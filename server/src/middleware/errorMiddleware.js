export function notFound(req, res) { res.status(404).json({ message: `Route not found: ${req.originalUrl}` }) }
export function errorHandler(error, _req, res, _next) {
  console.error(error)
  const status = error.name === 'ValidationError' ? 400 : error.code === 11000 ? 409 : 500
  res.status(status).json({ message: status === 500 ? 'Something went wrong' : error.message })
}
