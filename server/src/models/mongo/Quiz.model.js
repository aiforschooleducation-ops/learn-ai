import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
  id: { type: String, required: true },
  text: { type: String },
  emoji: { type: String },
  media_url: { type: String },
}, { _id: false });

const questionSchema = new mongoose.Schema({
  order: { type: Number, required: true },
  type: { type: String, required: true, default: 'multiple_choice' },
  prompt: { type: String, required: true },
  media_url: { type: String },
  options: [optionSchema],
  correct_option_id: { type: String, required: true },
  explanation: { type: String, required: true },
}, { _id: true });

const quizSchema = new mongoose.Schema({
  lesson_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true },
  title: { type: String, required: true },
  pass_score: { type: Number, default: 3 },
  is_published: { type: Boolean, default: false },
  questions: [questionSchema],
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

quizSchema.index({ lesson_id: 1 });

export const Quiz = mongoose.model('Quiz', quizSchema);
