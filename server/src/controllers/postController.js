import slugify from 'slugify'
import Post from '../models/Post.js'
import Comment from '../models/Comment.js'

const details = (query) => query.populate('author', 'username avatar bio')
export async function listPosts(req, res, next) {
  try {
    const page = Number(req.query.page || 1), limit = Number(req.query.limit || 9)
    const filter = {}
    if (req.query.tag) filter.tags = req.query.tag.toLowerCase()
    if (req.query.author) filter.author = req.query.author
    if (req.query.search) filter.$text = { $search: req.query.search }
    const sort = req.query.sort === 'oldest' ? { createdAt: 1 } : req.query.sort === 'popular' ? { likes: -1, createdAt: -1 } : { createdAt: -1 }
    const [posts, total] = await Promise.all([details(Post.find(filter).sort(sort).skip((page - 1) * limit).limit(limit)), Post.countDocuments(filter)])
    res.json({ posts, page, pages: Math.ceil(total / limit), total })
  } catch (error) { next(error) }
}
export async function getPost(req, res, next) {
  try {
    const post = await details(Post.findOne({ $or: [{ _id: req.params.id }, { slug: req.params.id }] }))
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json({ post })
  } catch (error) { next(error) }
}
export async function createPost(req, res, next) {
  try {
    const { title, content, excerpt, tags = [], coverImage = '' } = req.body
    const baseSlug = slugify(title, { lower: true, strict: true })
    const slug = `${baseSlug}-${Date.now().toString(36)}`
    const post = await Post.create({ title, content, excerpt, tags, coverImage, slug, author: req.user._id })
    res.status(201).json({ post: await details(Post.findById(post._id)) })
  } catch (error) { next(error) }
}
export async function updatePost(req, res, next) {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { ...req.body }, { new: true, runValidators: true })
    res.json({ post: await details(Post.findById(post._id)) })
  } catch (error) { next(error) }
}
export async function deletePost(req, res, next) {
  try { await Promise.all([Post.findByIdAndDelete(req.params.id), Comment.deleteMany({ post: req.params.id })]); res.json({ message: 'Post deleted' }) } catch (error) { next(error) }
}
