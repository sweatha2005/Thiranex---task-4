import { body, query, validationResult } from 'express-validator'

export const validate = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() })
  next()
}
export const authValidation = [
  body('username').optional().trim().isLength({ min: 3, max: 30 }).withMessage('Username must be 3-30 characters'),
  body('email').isEmail().withMessage('Enter a valid email').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters').matches(/[A-Z]/).withMessage('Password needs an uppercase letter').matches(/[0-9]/).withMessage('Password needs a number')
]
export const loginValidation = [body('email').isEmail().withMessage('Enter a valid email').normalizeEmail(), body('password').notEmpty().withMessage('Password is required')]
export const postValidation = [body('title').trim().isLength({ min: 3, max: 140 }).withMessage('Title must be 3-140 characters'), body('content').trim().isLength({ min: 20 }).withMessage('Content must be at least 20 characters')]
export const commentValidation = [body('content').trim().isLength({ min: 1, max: 1000 }).withMessage('Comment must be 1-1000 characters')]
export const paginationValidation = [query('page').optional().isInt({ min: 1 }), query('limit').optional().isInt({ min: 1, max: 50 })]
