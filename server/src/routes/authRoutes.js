import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { register, login, me, logout } from '../controllers/authController.js'
import { protect } from '../middleware/authMiddleware.js'
import { authValidation, loginValidation, validate } from '../middleware/validation.js'

const router = Router()
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 50, message: { message: 'Too many attempts, try again later' } })
router.post('/register', authLimiter, authValidation, validate, register)
router.post('/login', authLimiter, loginValidation, validate, login)
router.get('/me', protect, me)
router.post('/logout', protect, logout)
export default router
