import mongoose from 'mongoose';

const chatMessageSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  question: { type: String, required: true, maxlength: 1200 },
  answer: { type: String, required: true, maxlength: 5000 }
}, { timestamps: true });
chatMessageSchema.index({ userId: 1, createdAt: -1 });
export default mongoose.model('ChatMessage', chatMessageSchema);
