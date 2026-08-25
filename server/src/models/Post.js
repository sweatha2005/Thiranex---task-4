import mongoose from 'mongoose'

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  content: { type: String, required: true },
  excerpt: { type: String, default: '' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String, trim: true, lowercase: true }],
  coverImage: { type: String, default: '' },
  slug: { type: String, required: true, unique: true },
  likes: { type: Number, default: 0 }
}, { timestamps: true })
postSchema.index({ title: 'text', content: 'text' })
postSchema.index({ tags: 1, createdAt: -1 })
export default mongoose.model('Post', postSchema)
