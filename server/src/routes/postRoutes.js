import { Router } from 'express'
import Post from '../models/Post.js'
import { listPosts, getPost, createPost, updatePost, deletePost } from '../controllers/postController.js'
import { protect, ownerOrAdmin } from '../middleware/authMiddleware.js'
import { postValidation, paginationValidation, validate } from '../middleware/validation.js'

const router = Router()
router.get('/', paginationValidation, validate, listPosts)
router.get('/:id', getPost)
router.post('/', protect, postValidation, validate, createPost)
router.put('/:id', protect, ownerOrAdmin(async (req) => (await Post.findById(req.params.id))?.author), postValidation, validate, updatePost)
router.delete('/:id', protect, ownerOrAdmin(async (req) => (await Post.findById(req.params.id))?.author), deletePost)
export default router
