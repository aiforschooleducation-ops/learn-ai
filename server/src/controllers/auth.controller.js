import * as authService from '../services/auth.service.js';
import { blacklistToken } from '../middleware/auth.js';

export async function studentLogin(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: { code: 'MISSING_FIELDS', message: 'username and password required' } });
    }
    const result = await authService.loginStudent(username, password);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}

export async function adminLogin(req, res, next) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: { code: 'MISSING_FIELDS', message: 'username and password required' } });
    }
    const result = await authService.loginAdmin(username, password);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}

export async function logout(req, res) {
  blacklistToken(req.token);
  res.json({ data: { ok: true } });
}

export async function me(req, res, next) {
  try {
    const user = await authService.getMe(req.user.id);
    res.json({ data: user });
  } catch (err) {
    next(err);
  }
}
