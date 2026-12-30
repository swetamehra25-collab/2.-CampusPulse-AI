import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const credentials = z.object({ email: z.string().trim().email().max(254).transform(value => value.toLowerCase()), password: z.string().min(8).max(72) });
router.post('/register', async (req, res, next) => {
  try {
    const data = z.object({ name: z.string().trim().min(2).max(80), email: credentials.shape.email, password: credentials.shape.password, role: z.enum(['student', 'faculty']).default('student') }).parse(req.body);
    const user = await User.create({ ...data, password: await bcrypt.hash(data.password, 12) });
    res.status(201).json({ success: true, data: { token: sign(user), user: publicUser(user) } });
  } catch (error) { if (error.name === 'ZodError') error.status = 400; next(error); }
});
router.post('/login', async (req, res, next) => {
  try {
    const data = credentials.parse(req.body);
    const user = await User.findOne({ email: data.email }).select('+password');
    if (!user || !(await bcrypt.compare(data.password, user.password))) return res.status(401).json({ success: false, message: 'Email or password is incorrect.' });
    res.json({ success: true, data: { token: sign(user), user: publicUser(user) } });
  } catch (error) { if (error.name === 'ZodError') error.status = 400; next(error); }
});
router.get('/me', requireAuth, (req, res) => res.json({ success: true, data: { user: publicUser(req.user) } }));
router.patch('/me', requireAuth, async (req, res, next) => {
  try {
    const data = z.object({ name: z.string().trim().min(2).max(80) }).parse(req.body);
    const user = await User.findByIdAndUpdate(req.user._id, data, { new: true, runValidators: true }).select('_id name email role createdAt');
    res.json({ success: true, data: { user: publicUser(user) } });
  } catch (error) { if (error.name === 'ZodError') error.status = 400; next(error); }
});
function sign(user) { return jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' }); }
function publicUser(user) { return { id: user._id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt }; }
export default router;
