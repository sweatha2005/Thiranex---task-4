import { Router } from 'express'
import Comment from '../models/Comment.js'
import Post from '../models/Post.js'
import { protect, ownerOrAdmin } from '../middleware/authMiddleware.js'
import { commentValidation, validate } from '../middleware/validation.js'
import { listComments, createComment, updateComment, deleteComment } from '../controllers/commentController.js'

const router = Router()
router.get('/post/:postId', listComments)
router.post('/post/:postId', protect, commentValidation, validate, createComment)
router.put('/:id', protect, ownerOrAdmin(async (req) => (await Comment.findById(req.params.id))?.author), commentValidation, validate, updateComment)
router.delete('/:id', protect, ownerOrAdmin(async (req) => { const comment = await Comment.findById(req.params.id); if (!comment) return null; const post = await Post.findById(comment.post); return req.user._id.equals(post.author) ? req.user._id : comment.author }), deleteComment)
export const nestedCommentRoutes = Router({ mergeParams: true })
nestedCommentRoutes.get('/', listComments)
nestedCommentRoutes.post('/', protect, commentValidation, validate, createComment)
export default router
