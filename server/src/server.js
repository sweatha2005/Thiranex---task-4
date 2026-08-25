import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import postRoutes from './routes/postRoutes.js'
import commentRoutes, { nestedCommentRoutes } from './routes/commentRoutes.js'
import { notFound, errorHandler } from './middleware/errorMiddleware.js'

const app = express()
const port = process.env.PORT || 5000

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json({ limit: '1mb' }))
app.use(morgan('dev'))
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'inkwell-api' }))
app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/comments', commentRoutes)
app.use('/api/posts/:postId/comments', nestedCommentRoutes)
app.use(notFound)
app.use(errorHandler)

if (process.env.NODE_ENV !== 'test') {
  connectDB().then(() => app.listen(port, () => console.log(`Inkwell API running on port ${port}`)))
    .catch((error) => { console.error(error.message); process.exit(1) })
}

export default app
