import { Router } from 'express';
import Notice from '../models/Notice.js';
import Reminder from '../models/Reminder.js';

const router = Router();
router.get('/stats', async (req, res, next) => {
  try {
    const now = new Date();
    const [totalNotices, highPriority, upcomingDeadlines, completedTasks, pendingReminders, recentNotices, categories, upcomingEvents] = await Promise.all([
      Notice.countDocuments({ userId: req.user._id }),
      Notice.countDocuments({ userId: req.user._id, priority: 'High' }),
      Reminder.countDocuments({ userId: req.user._id, status: 'pending', dueDate: { $gte: now } }),
      Reminder.countDocuments({ userId: req.user._id, status: 'completed' }),
      Reminder.countDocuments({ userId: req.user._id, status: 'pending' }),
      Notice.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(5),
      Notice.aggregate([{ $match: { userId: req.user._id } }, { $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
      Notice.find({ userId: req.user._id, eventDate: { $gte: now } }).sort({ eventDate: 1 }).limit(4)
    ]);
    res.json({ success: true, data: { stats: { totalNotices, highPriority, upcomingDeadlines, completedTasks, pendingReminders }, recentNotices, categories, upcomingEvents } });
  } catch (error) { next(error); }
});
export default router;
