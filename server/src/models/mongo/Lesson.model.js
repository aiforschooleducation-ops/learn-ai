import mongoose from 'mongoose';

const screenSchema = new mongoose.Schema({
  order: { type: Number, required: true },
  type: { type: String, required: true, default: 'placeholder' },
  title: { type: String },
  content: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { _id: true });

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, default: 'AI Basics' },
  grade: { type: Number, required: true, default: 1 },
  order: { type: Number, required: true },
  class_ids: [{ type: String }],
  thumbnail_url: { type: String },
  estimated_minutes: { type: Number, default: 5 },
  is_published: { type: Boolean, default: false },
  screens: [screenSchema],
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
});

lessonSchema.index({ grade: 1, order: 1 });
lessonSchema.index({ class_ids: 1 });

export const Lesson = mongoose.model('Lesson', lessonSchema);
