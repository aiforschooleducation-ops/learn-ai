import { Quiz } from '../models/mongo/Quiz.model.js';
import * as progressModel from '../models/pg/progress.model.js';
import { Lesson } from '../models/mongo/Lesson.model.js';

/** Strip sensitive fields before sending quiz to client */
function sanitizeQuiz(quiz) {
  return {
    id: quiz._id.toString(),
    title: quiz.title,
    passScore: quiz.pass_score,
    questions: quiz.questions
      .sort((a, b) => a.order - b.order)
      .map(q => ({
        id: q._id.toString(),
        order: q.order,
        type: q.type,
        prompt: q.prompt,
        mediaUrl: q.media_url,
        options: q.options,
        // correct_option_id and explanation intentionally omitted
      })),
  };
}

export async function getQuizForLesson(studentId, lessonId) {
  // Require lesson to be completed
  const progress = await progressModel.getProgress(studentId, lessonId);
  if (!progress || progress.status !== 'completed') {
    throw Object.assign(
      new Error('Complete the lesson before taking the quiz'),
      { status: 403, code: 'LESSON_NOT_COMPLETED' }
    );
  }

  const quiz = await Quiz.findOne({ lesson_id: lessonId, is_published: true }).lean();
  if (!quiz) throw Object.assign(new Error('Quiz not found'), { status: 404, code: 'NOT_FOUND' });

  return sanitizeQuiz(quiz);
}

export async function submitQuiz(studentId, quizId, answers) {
  const quiz = await Quiz.findById(quizId).lean();
  if (!quiz) throw Object.assign(new Error('Quiz not found'), { status: 404, code: 'NOT_FOUND' });

  const lessonId = quiz.lesson_id.toString();

  // Build correct answer map
  const correctMap = new Map(quiz.questions.map(q => [q._id.toString(), q]));

  let score = 0;
  const breakdown = answers.map(({ questionId, chosenOptionId }) => {
    const question = correctMap.get(questionId);
    if (!question) return null;
    const correct = question.correct_option_id === chosenOptionId;
    if (correct) score++;
    return {
      questionId,
      correct,
      chosenOptionId,
      correctOptionId: question.correct_option_id,
      explanation: question.explanation,
    };
  }).filter(Boolean);

  const passed = score >= quiz.pass_score;

  // Save attempt
  const attempt = await progressModel.saveQuizAttempt({
    studentId,
    quizMongoId: quizId,
    lessonMongoId: lessonId,
    score,
    passed,
    answers: breakdown,
  });

  // Find next lesson if passed
  let nextLessonId = null;
  if (passed) {
    const currentLesson = await Lesson.findById(lessonId).lean();
    if (currentLesson) {
      const nextLesson = await Lesson.findOne({
        class_ids: { $in: currentLesson.class_ids },
        order: currentLesson.order + 1,
        is_published: true,
      }).lean();
      if (nextLesson) nextLessonId = nextLesson._id.toString();
    }
  }

  return {
    score,
    passed,
    passScore: quiz.pass_score,
    breakdown,
    attemptId: attempt.id,
    nextLessonId,
  };
}
