import bcrypt from 'bcryptjs';
import * as userModel from '../models/pg/user.model.js';
import * as schoolModel from '../models/pg/school.model.js';
import * as progressModel from '../models/pg/progress.model.js';
import { Lesson } from '../models/mongo/Lesson.model.js';
import { Quiz } from '../models/mongo/Quiz.model.js';
import { parseStudentCSV } from '../utils/csvParser.js';
import { generateUsername, generatePassword } from '../utils/passwordGenerator.js';

export async function getSchools() {
  return schoolModel.findAll();
}

export async function createSchool({ name, code }) {
  if (!name || !code) throw Object.assign(new Error('name and code required'), { status: 400, code: 'MISSING_FIELDS' });
  const school = await schoolModel.create({ name, code });
  if (!school) throw Object.assign(new Error('School code already exists'), { status: 409, code: 'CONFLICT' });
  return school;
}

export async function getClasses(schoolId) {
  if (!schoolId) throw Object.assign(new Error('schoolId required'), { status: 400, code: 'MISSING_FIELDS' });
  return schoolModel.findAllClasses(schoolId);
}

export async function createClass({ schoolId, name, grade }) {
  if (!schoolId || !name) throw Object.assign(new Error('schoolId and name required'), { status: 400, code: 'MISSING_FIELDS' });
  return schoolModel.createClass({ schoolId, name, grade: grade || 1 });
}

export async function uploadStudents(buffer, adminSchoolId) {
  const { rows, errors } = parseStudentCSV(buffer);

  const created = [];
  for (const row of rows) {
    try {
      const classRecord = await schoolModel.findClassById(row.classId);
      if (!classRecord) {
        errors.push({ row: '?', reason: `class_id ${row.classId} not found` });
        continue;
      }

      const plainPassword = generatePassword();
      const username = generateUsername(row.displayName);
      const passwordHash = await bcrypt.hash(plainPassword, 10);

      const user = await userModel.createUser({
        username,
        passwordHash,
        role: 'student',
        displayName: row.displayName,
        schoolId: classRecord.school_id,
      });

      await schoolModel.createEnrollment(user.id, row.classId);

      created.push({ displayName: row.displayName, username, password: plainPassword });
    } catch (err) {
      errors.push({ row: '?', reason: err.message });
    }
  }

  return { created: created.length, errors, credentials: created };
}

export async function getStudents(classId, page = 1, limit = 50) {
  const students = await userModel.listByClass(classId);
  const total = students.length;
  const start = (page - 1) * limit;
  return { students: students.slice(start, start + limit), total, page, limit };
}

export async function getClassProgress(classId) {
  return progressModel.getClassProgressSummary(classId);
}

export async function getStudentProgress(studentId) {
  const user = await userModel.findById(studentId);
  if (!user) throw Object.assign(new Error('Student not found'), { status: 404, code: 'NOT_FOUND' });

  const progressRows = await progressModel.getAllProgress(studentId);
  const attempts = await progressModel.getStudentQuizAttempts(studentId);

  const progressMap = new Map(progressRows.map(r => [r.lesson_mongo_id, r]));
  const bestAttemptMap = new Map();
  for (const a of attempts) {
    const existing = bestAttemptMap.get(a.lesson_mongo_id);
    if (!existing || a.score > existing.score) bestAttemptMap.set(a.lesson_mongo_id, a);
  }
  const attemptCountMap = new Map();
  for (const a of attempts) {
    attemptCountMap.set(a.lesson_mongo_id, (attemptCountMap.get(a.lesson_mongo_id) || 0) + 1);
  }

  // Fetch all lessons this student has interacted with
  const lessonIds = [...new Set([...progressMap.keys(), ...bestAttemptMap.keys()])];
  const lessons = lessonIds.length
    ? await Lesson.find({ _id: { $in: lessonIds } }).lean()
    : [];

  const lessonList = lessons.map(l => {
    const id = l._id.toString();
    const p = progressMap.get(id);
    const best = bestAttemptMap.get(id);
    return {
      lessonId: id,
      title: l.title,
      status: p?.status || 'not_started',
      screensCompleted: p?.screens_completed || 0,
      totalScreens: l.screens.length,
      quizBestScore: best?.score ?? null,
      quizPassed: best?.passed ?? null,
      quizAttempts: attemptCountMap.get(id) || 0,
    };
  });

  return { student: { id: user.id, displayName: user.display_name, username: user.username }, lessons: lessonList };
}

export async function createLesson({ title, subject, grade, order, classIds, estimatedMinutes }) {
  const lesson = new Lesson({ title, subject, grade, order, class_ids: classIds, estimated_minutes: estimatedMinutes, is_published: false });
  await lesson.save();
  return { id: lesson._id.toString(), title: lesson.title, order: lesson.order };
}

export async function addScreen(lessonId, { order, type, title, content }) {
  const lesson = await Lesson.findById(lessonId);
  if (!lesson) throw Object.assign(new Error('Lesson not found'), { status: 404, code: 'NOT_FOUND' });
  lesson.screens.push({ order, type: type || 'placeholder', title, content: content || {} });
  await lesson.save();
  const screen = lesson.screens[lesson.screens.length - 1];
  return { id: screen._id.toString(), order: screen.order, type: screen.type };
}

export async function createQuiz(lessonId, { title, passScore }) {
  const lesson = await Lesson.findById(lessonId);
  if (!lesson) throw Object.assign(new Error('Lesson not found'), { status: 404, code: 'NOT_FOUND' });
  const quiz = new Quiz({ lesson_id: lessonId, title, pass_score: passScore || 3, is_published: false });
  await quiz.save();
  return { id: quiz._id.toString(), title: quiz.title };
}

export async function addQuestion(quizId, { order, type, prompt, mediaUrl, options, correctOptionId, explanation }) {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) throw Object.assign(new Error('Quiz not found'), { status: 404, code: 'NOT_FOUND' });
  quiz.questions.push({ order, type: type || 'multiple_choice', prompt, media_url: mediaUrl, options: options || [], correct_option_id: correctOptionId, explanation });
  await quiz.save();
  const q = quiz.questions[quiz.questions.length - 1];
  return { id: q._id.toString(), order: q.order };
}
