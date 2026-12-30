import { Router } from 'express';
import { z } from 'zod';
import Reminder from '../models/Reminder.js';

const router = Router();
router.get('/', async (req, res, next) => {
  try {
    const reminders = await Reminder.find({ userId: req.user._id }).populate('noticeId', 'category priority summary').sort({ dueDate: 1 });
    res.json({ success: true, data: { reminders } });
  } catch (error) { next(error); }
});
router.put('/:id', async (req, res, next) => {
  try {
    const updates = z.object({ status: z.enum(['pending', 'completed']).optional(), title: z.string().trim().min(2).max(180).optional(), dueDate: z.string().datetime({ offset: true }).optional() }).strict().parse(req.body);
    if (!Object.keys(updates).length) return res.status(400).json({ success: false, message: 'Provide a status, title or due date to update.' });
    const reminder = await Reminder.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, updates, { new: true, runValidators: true }).populate('noticeId', 'category priority summary');
    if (!reminder) return res.status(404).json({ success: false, message: 'Reminder not found.' });
    res.json({ success: true, data: { reminder } });
  } catch (error) { if (error.name === 'ZodError') error.status = 400; next(error); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    const reminder = await Reminder.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!reminder) return res.status(404).json({ success: false, message: 'Reminder not found.' });
    res.json({ success: true, data: { deleted: true } });
  } catch (error) { next(error); }
});
export default router;
