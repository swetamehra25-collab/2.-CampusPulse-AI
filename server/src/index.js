import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';

const port = Number(process.env.PORT) || 5000;
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is required. Set it in server/.env.');
try {
  if (process.env.MONGODB_URI) await mongoose.connect(process.env.MONGODB_URI);
  else console.warn('MONGODB_URI is not set; API health works, but database-backed routes will fail.');
  app.listen(port, () => console.log(`CampusPulse API listening on port ${port}`));
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.message);
  process.exit(1);
}
