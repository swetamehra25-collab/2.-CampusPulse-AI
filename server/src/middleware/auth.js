import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function requireAuth(req, res, next) {
  try {
    const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
    if (!token) return res.status(401).json({ success: false, message: 'Please sign in to continue.' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.sub).select('_id name email role createdAt');
    if (!user) return res.status(401).json({ success: false, message: 'Session is no longer valid.' });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Your session expired. Please sign in again.' });
  }
}
