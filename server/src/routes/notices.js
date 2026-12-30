import { Router } from 'express';
import multer from 'multer';
import { PDFParse } from 'pdf-parse';
import Notice from '../models/Notice.js';
import Reminder from '../models/Reminder.js';
import { analyzeNotice } from '../services/gemini.js';
import { parseNotice } from '../utils/noticeValidation.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024, files: 1 }, fileFilter(req, file, done) {
  const valid = file.mimetype === 'application/pdf' && file.originalname.toLowerCase().endsWith('.pdf');
  done(valid ? null : Object.assign(new Error('Only PDF files are accepted.'), { status: 400 }), valid);
} });
router.post('/analyze', upload.single('file'), async (req, res, next) => {
  try {
    let text = typeof req.body.text === 'string' ? req.body.text.trim() : '';
    if (req.file) {
      if (req.file.buffer.subarray(0, 5).toString() !== '%PDF-') return res.status(400).json({ success: false, message: 'That file does not contain a valid PDF header.' });
      const parser = new PDFParse({ data: req.file.buffer });
      try { text = (await parser.getText()).text.trim(); }
      catch { return res.status(400).json({ success: false, message: 'This PDF could not be read. Try another PDF or paste its text.' }); }
      finally { await parser.destroy(); }
    }
    if (text.length < 12) return res.status(400).json({ success: false, message: 'Add at least 12 characters of notice text or upload a text-based PDF.' });
    if (text.length > 30000) return res.status(413).json({ success: false, message: 'Notice text is too long. Maximum is 30,000 characters.' });
    const analysis = await analyzeNotice(text);
    res.json({ success: true, data: { ...analysis, originalText: text, verificationRequired: true } });
  } catch (error) { next(error); }
});
router.post('/demo', async (req, res, next) => {
  try {
    const samples = [
      ['DBMS Assignment', 'BCA second-year students must submit their DBMS assignments before 15 January 2027.', 'Assignment', 'High', '2027-01-15'],
      ['Scholarship Applications', 'Eligible students must submit their scholarship applications before 20 January 2027.', 'Scholarship', 'High', '2027-01-20'],
      ['Annual College Fest', 'The annual college fest is scheduled for 25 January 2027.', 'Event', 'Medium', null, '2027-01-25'],
      ['Semester Examination Timetable', 'The semester examination timetable has been released. Check with your department for the timetable and venue.', 'Examination', 'High'],
      ['Summer Internship Programme', 'Applications are invited for a summer internship programme. Contact the placement cell for eligibility and application details.', 'Internship', 'Medium']
    ];
    const created = [];
    for (const [title, originalText, category, priority, deadline, eventDate] of samples) {
      let notice = await Notice.findOne({ userId: req.user._id, title: `[DEMO] ${title}` });
      if (!notice) notice = await Notice.create({ userId: req.user._id, title: `[DEMO] ${title}`, originalText, summary: originalText, category, priority, deadline: deadline || null, eventDate: eventDate || null, targetAudience: title.includes('Scholarship') ? 'Eligible students (demo)' : 'Students (demo)', actionRequired: deadline ? 'Complete the required submission before the listed date.' : 'Review the notice for details.', importantPoints: [originalText], isDeadlinePresent: Boolean(deadline) });
      created.push(notice);
      if (notice.deadline) await Reminder.updateOne({ noticeId: notice._id }, { $setOnInsert: { userId: req.user._id, noticeId: notice._id, title: notice.title, dueDate: notice.deadline } }, { upsert: true });
    }
    res.status(201).json({ success: true, data: { notices: created, count: created.length, demo: true } });
  } catch (error) { next(error); }
});
router.post('/', async (req, res, next) => {
  try {
    const data = parseNotice(req.body);
    const notice = await Notice.create({ ...data, userId: req.user._id });
    if (notice.deadline) await Reminder.create({ userId: req.user._id, noticeId: notice._id, title: notice.title, dueDate: notice.deadline });
    res.status(201).json({ success: true, data: { notice } });
  } catch (error) { next(error); }
});
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(60, Math.max(1, Number.parseInt(req.query.limit, 10) || 30));
    const filter = { userId: req.user._id };
    if (req.query.category) filter.category = req.query.category;
    if (req.query.priority) filter.priority = req.query.priority;
    if (req.query.q) filter.$or = ['title', 'summary', 'originalText'].map(key => ({ [key]: { $regex: escapeRegex(String(req.query.q).slice(0, 80)), $options: 'i' } }));
    const [notices, total] = await Promise.all([Notice.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit), Notice.countDocuments(filter)]);
    res.json({ success: true, data: { notices, total, page, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const notice = await Notice.findOne({ _id: req.params.id, userId: req.user._id });
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    res.json({ success: true, data: { notice } });
  } catch (error) { next(error); }
});
router.put('/:id', async (req, res, next) => {
  try {
    const data = parseNotice(req.body);
    const notice = await Notice.findOneAndUpdate({ _id: req.params.id, userId: req.user._id }, data, { new: true, runValidators: true });
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    if (notice.deadline) await Reminder.findOneAndUpdate({ userId: req.user._id, noticeId: notice._id }, { $set: { title: notice.title, dueDate: notice.deadline } }, { upsert: true, new: true, setDefaultsOnInsert: true });
    else await Reminder.deleteOne({ userId: req.user._id, noticeId: notice._id });
    res.json({ success: true, data: { notice } });
  } catch (error) { next(error); }
});
router.delete('/:id', async (req, res, next) => {
  try {
    const notice = await Notice.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });
    await Reminder.deleteOne({ userId: req.user._id, noticeId: notice._id });
    res.json({ success: true, data: { deleted: true } });
  } catch (error) { next(error); }
});
function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
export default router;
