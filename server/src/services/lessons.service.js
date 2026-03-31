import { Lesson } from '../models/mongo/Lesson.model.js';
import * as progressModel from '../models/pg/progress.model.js';
import * as schoolModel from '../models/pg/school.model.js';

/**
 * Returns lessons for a class with unlock status computed per student.
 * Lesson order: 1 is always unlocked. Each subsequent lesson requires
 * the previous one to be 'completed'.
 */
export async function getLessonsWithStatus(studentId, classId) {
  const cls = await schoolModel.findClassById(classId);
  if (!cls) throw Object.assign(new Error('Class not found'), { status: 404, code: 'NOT_FOUND' });

  const lessons = await Lesson.find({ class_ids: String(classId), is_published: true })
    .sort({ order: 1 })
    .lean();

  const progressRows = await progressModel.getAllProgress(studentId);
  const progressMap = new Map(progressRows.map(r => [r.lesson_mongo_id, r]));

  return lessons.map((lesson, index) => {
    const lessonId = lesson._id.toString();
    const progress = progressMap.get(lessonId);

    let status;
    if (index === 0) {
      status = progress?.status || 'not_started';
    } else {
      const prevLesson = lessons[index - 1];
      const prevProgress = progressMap.get(prevLesson._id.toString());
      if (prevProgress?.status === 'completed') {
        status = progress?.status || 'not_started';
      } else {
        status = 'locked';
      }
    }

    return {
      id: lessonId,
      title: lesson.title,
      order: lesson.order,
      thumbnailUrl: lesson.thumbnail_url,
      estimatedMinutes: lesson.estimated_minutes,
      status,
      screensCompleted: progress?.screens_completed || 0,
      totalScreens: lesson.screens.length,
    };
  });
}

export async function getLesson(studentId, lessonId) {
  const lesson = await Lesson.findById(lessonId).lean();
  if (!lesson) throw Object.assign(new Error('Lesson not found'), { status: 404, code: 'NOT_FOUND' });

  // Enforce lock: first lesson always accessible; others require previous completed
  if (lesson.order > 1) {
    const prevLesson = await Lesson.findOne({
      class_ids: { $in: lesson.class_ids },
      order: lesson.order - 1,
    }).lean();

    if (prevLesson) {
      const prevProgress = await progressModel.getProgress(studentId, prevLesson._id.toString());
      if (!prevProgress || prevProgress.status !== 'completed') {
        throw Object.assign(new Error('Complete the previous lesson first'), { status: 403, code: 'LESSON_LOCKED' });
      }
    }
  }

  return {
    id: lesson._id.toString(),
    title: lesson.title,
    order: lesson.order,
    estimatedMinutes: lesson.estimated_minutes,
    screens: lesson.screens
      .sort((a, b) => a.order - b.order)
      .map(s => ({
        id: s._id.toString(),
        order: s.order,
        type: s.type,
        title: s.title,
        content: s.content,
      })),
  };
}
