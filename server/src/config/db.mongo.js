import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectMongo() {
  await mongoose.connect(env.MONGODB_URI);
  console.log('[mongo] Connected to MongoDB');
}
