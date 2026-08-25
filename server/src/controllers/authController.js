import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const publicUser = (user) => ({ id: user._id, username: user.username, email: user.email, bio: user.bio, avatar: user.avatar, createdAt: user.createdAt })
const tokenFor = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })
export async function register(req, res, next) {
  try {
    const { username, email, password } = req.body
    const exists = await User.findOne({ $or: [{ email }, { username }] })
    if (exists) return res.status(409).json({ message: exists.email === email ? 'Email is already registered' : 'Username is already taken' })
    const user = await User.create({ username, email, password: await bcrypt.hash(password, 12) })
    res.status(201).json({ token: tokenFor(user), user: publicUser(user) })
  } catch (error) { next(error) }
}
export async function login(req, res, next) {
  try {
    const user = await User.findOne({ email: req.body.email }).select('+password')
    if (!user || !(await bcrypt.compare(req.body.password, user.password))) return res.status(401).json({ message: 'Invalid email or password' })
    res.json({ token: tokenFor(user), user: publicUser(user) })
  } catch (error) { next(error) }
}
export function me(req, res) { res.json({ user: publicUser(req.user) }) }
export function logout(_req, res) { res.json({ message: 'Logged out. Remove the token on the client.' }) }
