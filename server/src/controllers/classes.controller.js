import * as schoolModel from '../models/pg/school.model.js';
import * as lessonsService from '../services/lessons.service.js';

export async function getMyClasses(req, res, next) {
  try {
    const classes = await schoolModel.getStudentClasses(req.user.id);
    res.json({ data: classes });
  } catch (err) {
    next(err);
  }
}

export async function getLessonsForClass(req, res, next) {
  try {
    const { classId } = req.params;
    const lessons = await lessonsService.getLessonsWithStatus(req.user.id, classId);
    res.json({ data: lessons });
  } catch (err) {
    next(err);
  }
}
