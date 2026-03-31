import bcrypt from 'bcryptjs';
import * as userModel from '../models/pg/user.model.js';
import { signToken } from '../utils/jwt.js';

export async function loginStudent(username, password) {
  const user = await userModel.findByUsername(username);
  if (!user || user.role !== 'student') {
    throw Object.assign(new Error('Invalid username or password'), { status: 401, code: 'INVALID_CREDENTIALS' });
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw Object.assign(new Error('Invalid username or password'), { status: 401, code: 'INVALID_CREDENTIALS' });
  }

  await userModel.updateLastLogin(user.id);

  const token = signToken({ id: user.id, username: user.username, role: user.role, schoolId: user.school_id });
  return {
    token,
    user: { id: user.id, username: user.username, displayName: user.display_name, role: user.role },
  };
}

export async function loginAdmin(username, password) {
  const user = await userModel.findByUsername(username);
  if (!user || user.role !== 'admin') {
    throw Object.assign(new Error('Invalid username or password'), { status: 401, code: 'INVALID_CREDENTIALS' });
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    throw Object.assign(new Error('Invalid username or password'), { status: 401, code: 'INVALID_CREDENTIALS' });
  }

  await userModel.updateLastLogin(user.id);

  const token = signToken({ id: user.id, username: user.username, role: user.role, schoolId: user.school_id });
  return {
    token,
    user: { id: user.id, username: user.username, displayName: user.display_name, role: user.role },
  };
}

export async function getMe(userId) {
  const user = await userModel.findById(userId);
  if (!user) throw Object.assign(new Error('User not found'), { status: 404, code: 'NOT_FOUND' });
  return { id: user.id, username: user.username, displayName: user.display_name, role: user.role, schoolId: user.school_id };
}
