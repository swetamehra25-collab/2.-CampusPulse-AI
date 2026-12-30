import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 180 },
  originalText: { type: String, required: true, maxlength: 30000 },
  summary: { type: String, required: true, maxlength: 1800 },
  category: { type: String, enum: ['Assignment', 'Examination', 'Event', 'Scholarship', 'Internship', 'Placement', 'General Announcement', 'Other'], default: 'Other' },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  deadline: { type: Date, default: null },
  eventDate: { type: Date, default: null },
  targetAudience: { type: String, default: 'All students', maxlength: 300 },
  actionRequired: { type: String, default: 'No specific action stated', maxlength: 600 },
  importantPoints: { type: [String], default: [], validate: value => value.length <= 12 },
  isDeadlinePresent: { type: Boolean, default: false }
}, { timestamps: true });
noticeSchema.index({ userId: 1, createdAt: -1 });
noticeSchema.index({ userId: 1, deadline: 1 });
noticeSchema.index({ userId: 1, category: 1, priority: 1 });
export default mongoose.model('Notice', noticeSchema);
