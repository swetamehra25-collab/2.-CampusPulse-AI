import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  noticeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Notice', required: true },
  title: { type: String, required: true, trim: true, maxlength: 180 },
  dueDate: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' }
}, { timestamps: true });
reminderSchema.index({ userId: 1, dueDate: 1, status: 1 });
reminderSchema.index({ noticeId: 1 }, { unique: true });
export default mongoose.model('Reminder', reminderSchema);
