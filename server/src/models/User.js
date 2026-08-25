import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true, minlength: 3, maxlength: 30 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  bio: { type: String, default: '', maxlength: 240 },
  avatar: { type: String, default: '' }
}, { timestamps: true })
userSchema.index({ username: 1 }, { unique: true })
export default mongoose.model('User', userSchema)
