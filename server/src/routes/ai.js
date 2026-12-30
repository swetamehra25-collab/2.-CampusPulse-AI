import { Router } from 'express';
import { z } from 'zod';
import Notice from '../models/Notice.js';
import ChatMessage from '../models/ChatMessage.js';
import { answerFromNotices } from '../services/gemini.js';

const router = Router();
router.post('/chat', async (req, res, next) => {
  try {
    const { question } = z.object({ question: z.string().trim().min(3).max(1200) }).parse(req.body);
    const terms = question.toLowerCase().match(/[a-z0-9]{3,}/g) || [];
    const relevant = terms.length ? await Notice.find({ userId: req.user._id, $or: terms.slice(0, 12).flatMap(term => ['title', 'summary', 'category', 'actionRequired'].map(field => ({ [field]: { $regex: escapeRegex(term), $options: 'i' } }))) }).sort({ createdAt: -1 }).limit(20) : [];
    const notices = relevant.length ? relevant : await Notice.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(12);
    const answer = await answerFromNotices(question, notices);
    const message = await ChatMessage.create({ userId: req.user._id, question, answer });
    res.json({ success: true, data: { answer, messageId: message._id, contextCount: notices.length } });
  } catch (error) { if (error.name === 'ZodError') error.status = 400; next(error); }
});
function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
export default router;
