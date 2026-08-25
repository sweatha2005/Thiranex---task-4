# Inkwell

A full-stack blog platform with authentication, post CRUD, threaded-comment-ready comments, search, sorting, and a responsive Tailwind UI.

## Stack

- **Client:** React 18, Vite, React Router, Axios, Tailwind CSS, Lucide
- **Server:** Node.js, Express, MongoDB/Mongoose, JWT, bcryptjs

## Run locally

Prerequisites: Node.js 18+ and a running MongoDB instance (local or Atlas).

```bash
npm run install:all
Copy-Item server/.env.example server/.env
# Edit server/.env with your MongoDB URI and a long JWT secret
npm run dev
```

The web app runs at `http://localhost:5173` and the API at `http://localhost:5000`.

For a production client build:

```bash
npm run build
```

Set `VITE_API_URL` in `client/.env` when the API is hosted somewhere other than `http://localhost:5000/api`.

## Security notes

JWT access tokens are stored in `localStorage` for this starter so the Axios interceptor can attach them easily. This is convenient, but JavaScript-readable storage increases exposure to token theft if an XSS vulnerability is introduced. For production, prefer a short-lived access token plus a refresh token in a `Secure`, `HttpOnly`, `SameSite` cookie, with CSRF protection and token rotation. The server still validates every ownership operation independently of client state.

## API

All error responses use `{ "message": "..." }`. Protected requests send `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Get a JWT |
| GET | `/api/auth/me` | Get the current user |
| POST | `/api/auth/logout` | Logout acknowledgement; client removes token |
| GET | `/api/posts?page=1&limit=9&sort=newest&search=...&tag=...` | Browse posts |
| GET | `/api/posts/:id` | Read by ID or slug |
| POST | `/api/posts` | Create a post (protected) |
| PUT | `/api/posts/:id` | Edit own post (protected) |
| DELETE | `/api/posts/:id` | Delete own post (protected) |
| GET | `/api/posts/:postId/comments` | List post comments |
| POST | `/api/posts/:postId/comments` | Add a comment (protected) |
| PUT | `/api/comments/:id` | Edit own comment (protected) |
| DELETE | `/api/comments/:id` | Delete own comment, or post-owner comment (protected) |

Example registration:

```json
POST /api/auth/register
{
  "username": "mira",
  "email": "mira@example.com",
  "password": "Writing123"
}
```

Example post:

```json
POST /api/posts
{
  "title": "The shape of a good morning",
  "excerpt": "A small observation about beginning again.",
  "content": "Some days begin quietly, and that is enough...",
  "tags": ["life", "practice"]
}
```

## Stretch features

1. Likes and saved reading lists
2. Image uploads with object storage
3. Categories and richer Markdown rendering
4. Admin moderation dashboard
5. Dark mode and email notifications
