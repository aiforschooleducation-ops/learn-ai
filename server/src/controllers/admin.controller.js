import * as adminService from '../services/admin.service.js';

export async function getSchools(req, res, next) {
  try {
    res.json({ data: await adminService.getSchools() });
  } catch (err) { next(err); }
}

export async function createSchool(req, res, next) {
  try {
    res.status(201).json({ data: await adminService.createSchool(req.body) });
  } catch (err) { next(err); }
}

export async function getClasses(req, res, next) {
  try {
    res.json({ data: await adminService.getClasses(req.query.schoolId) });
  } catch (err) { next(err); }
}

export async function createClass(req, res, next) {
  try {
    res.status(201).json({ data: await adminService.createClass(req.body) });
  } catch (err) { next(err); }
}

export async function uploadStudents(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: { code: 'MISSING_FILE', message: 'CSV file required' } });
    }
    const result = await adminService.uploadStudents(req.file.buffer, req.user.schoolId);
    res.json({ data: result });
  } catch (err) { next(err); }
}

export async function getStudents(req, res, next) {
  try {
    const { classId, page, limit } = req.query;
    if (!classId) return res.status(400).json({ error: { code: 'MISSING_FIELDS', message: 'classId required' } });
    res.json({ data: await adminService.getStudents(classId, Number(page) || 1, Number(limit) || 50) });
  } catch (err) { next(err); }
}

export async function getClassProgress(req, res, next) {
  try {
    const { classId } = req.query;
    if (!classId) return res.status(400).json({ error: { code: 'MISSING_FIELDS', message: 'classId required' } });
    res.json({ data: await adminService.getClassProgress(classId) });
  } catch (err) { next(err); }
}

export async function getStudentProgress(req, res, next) {
  try {
    res.json({ data: await adminService.getStudentProgress(req.params.studentId) });
  } catch (err) { next(err); }
}

export async function createLesson(req, res, next) {
  try {
    const { title, subject, grade, order, classIds, estimatedMinutes } = req.body;
    res.status(201).json({ data: await adminService.createLesson({ title, subject, grade, order, classIds, estimatedMinutes }) });
  } catch (err) { next(err); }
}

export async function addScreen(req, res, next) {
  try {
    res.status(201).json({ data: await adminService.addScreen(req.params.lessonId, req.body) });
  } catch (err) { next(err); }
}

export async function createQuiz(req, res, next) {
  try {
    const { title, passScore } = req.body;
    res.status(201).json({ data: await adminService.createQuiz(req.params.lessonId, { title, passScore }) });
  } catch (err) { next(err); }
}

export async function addQuestion(req, res, next) {
  try {
    res.status(201).json({ data: await adminService.addQuestion(req.params.quizId, req.body) });
  } catch (err) { next(err); }
}
