import { validationResult } from 'express-validator';

export function validate(validations) {
  return async (req, res, next) => {
    for (const validation of validations) {
      await validation.run(req);
    }
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: errors.array().map(e => e.msg).join(', '),
        },
      });
    }
    next();
  };
}
