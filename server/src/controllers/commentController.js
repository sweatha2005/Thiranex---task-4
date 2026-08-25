import Comment from '../models/Comment.js'
import Post from '../models/Post.js'

export async function listComments(req, res, next) { try { const comments = await Comment.find({ post: req.params.postId }).populate('author', 'username avatar').sort({ createdAt: -1 }); res.json({ comments }) } catch (error) { next(error) } }
export async function createComment(req, res, next) {
  try { if (!await Post.exists({ _id: req.params.postId })) return res.status(404).json({ message: 'Post not found' }); const comment = await Comment.create({ content: req.body.content, parentComment: req.body.parentComment || null, post: req.params.postId, author: req.user._id }); res.status(201).json({ comment: await Comment.findById(comment._id).populate('author', 'username avatar') }) } catch (error) { next(error) }
}
export async function updateComment(req, res, next) { try { const comment = await Comment.findByIdAndUpdate(req.params.id, { content: req.body.content }, { new: true, runValidators: true }).populate('author', 'username avatar'); res.json({ comment }) } catch (error) { next(error) } }
export async function deleteComment(req, res, next) { try { await Comment.findByIdAndDelete(req.params.id); res.json({ message: 'Comment deleted' }) } catch (error) { next(error) } }
