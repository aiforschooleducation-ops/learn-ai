import { verifyToken as jwtVerify } from '../utils/jwt.js';

// In-memory token blacklist (upgrade to Redis for multi-instance)
const blacklist = new Set();

export function blacklistToken(token) {
  blacklist.add(token);
}

export function isBlacklisted(token) {
  return blacklist.has(token);
}

export function verifyToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Missing token' } });
  }

  const token = header.slice(7);

  if (isBlacklisted(token)) {
    return res.status(401).json({ error: { code: 'TOKEN_REVOKED', message: 'Token has been revoked' } });
  }

  try {
    const payload = jwtVerify(token);
    req.user = payload;
    req.token = token;
    next();
  } catch {
    return res.status(401).json({ error: { code: 'INVALID_TOKEN', message: 'Invalid or expired token' } });
  }
}

export function requireRole(role) {
  return (req, res, next) => {
    if (req.user?.role !== role) {
      return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Insufficient permissions' } });
    }
    next();
  };
}
