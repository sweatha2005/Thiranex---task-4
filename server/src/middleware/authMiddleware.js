import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Authentication required' })
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id)
    if (!req.user) return res.status(401).json({ message: 'User no longer exists' })
    next()
  } catch { res.status(401).json({ message: 'Invalid or expired token' }) }
}

export function ownerOrAdmin(getOwner) {
  return async (req, res, next) => {
    const owner = await getOwner(req)
    if (!owner) return res.status(404).json({ message: 'Resource not found' })
    if (owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'You do not own this resource' })
    next()
  }
}
