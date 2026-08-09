# Blog Platform with Comments

A full-stack blogging platform where users can register, log in, publish blog posts, and discuss them through comments. Built as a college full-stack development project using the MERN stack (MongoDB, Express, React, Node.js).

## Description

Blog Platform is a complete content-publishing application. Authenticated users can write, edit, and delete their own posts, while any visitor can browse, search, and filter posts by category. Logged-in users can comment on posts and remove their own comments. Authentication is handled with JWTs and passwords are hashed with bcrypt, so the app demonstrates real authentication/authorization patterns, not a toy login screen.

## Features

- User registration and login with hashed passwords (bcrypt) and JWT-based sessions
- Create, read, update, and delete blog posts (author-only edit/delete, enforced on the backend)
- Comment system: add comments, view comments, delete your own comments
- Search posts by title/content, filter by category, sort by latest/oldest
- Pagination on the blog listing page
- Protected routes on the frontend (Create Blog, Edit Blog, My Blogs, Profile)
- Loading states, empty states, and user-friendly error messages throughout
- Fully responsive UI (desktop, tablet, mobile)
- Seed script with sample users, posts, and comments for instant testing

## Technology Stack

**Frontend:** React 18, Vite, React Router, Axios, plain CSS (responsive, no UI framework)

**Backend:** Node.js, Express.js, JWT (jsonwebtoken), bcryptjs, CORS, dotenv

**Database:** MongoDB with Mongoose

## Project Structure

```text
blog-platform/
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, BlogCard, CommentSection, ProtectedRoute, PostForm, etc.
│   │   ├── pages/          # Home, AllBlogs, BlogDetails, Login, Register, CreateBlog, EditBlog, MyBlogs, Profile
│   │   ├── services/       # api.js (Axios instance) + authService, postService, commentService
│   │   ├── context/        # AuthContext (global auth state)
│   │   ├── hooks/          # useAuth
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── controllers/        # authController, postController, commentController
│   ├── models/             # User, Post, Comment (Mongoose schemas)
│   ├── routes/              # authRoutes, postRoutes, commentRoutes
│   ├── middleware/         # authMiddleware (JWT verification), errorMiddleware
│   ├── config/              # db.js (MongoDB connection)
│   ├── seed/                # seed.js (sample data)
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

## Installation

### 1. Clone the project

```bash
git clone <your-repo-url>
cd blog-platform
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Environment Setup

### Backend

Copy the example env file and fill in your values:

```bash
cd backend
cp .env.example .env
```

`backend/.env`:

```text
MONGODB_URI=mongodb://localhost:27017/blog-platform
JWT_SECRET=replace_this_with_a_long_random_secret
PORT=5000
```

- `MONGODB_URI` — your local MongoDB connection string, or a MongoDB Atlas URI
- `JWT_SECRET` — any long random string used to sign JWTs
- `PORT` — the port the API server runs on (defaults to 5000)

### Frontend

```bash
cd frontend
cp .env.example .env
```

`frontend/.env`:

```text
VITE_API_BASE_URL=http://localhost:5000/api
```

Vite is also pre-configured to proxy `/api` requests to `http://localhost:5000` during development, so the app works even without setting this variable.

## Database Setup

1. Install MongoDB locally, or create a free cluster on MongoDB Atlas.
2. Make sure MongoDB is running (`mongod` if local), or that your Atlas connection string is reachable.
3. Set `MONGODB_URI` in `backend/.env` accordingly.
4. (Optional but recommended) Seed sample data so you can test immediately:

```bash
cd backend
npm run seed
```

This creates 3 sample users, 6 blog posts, and several comments. Sample login: `alice@example.com` / `password123` (also works with `brian@example.com` and `chloe@example.com`, same password).

## Running the Backend

```bash
cd backend
npm run dev
```

The API will start on `http://localhost:5000`. Health check: `GET http://localhost:5000/api/health`.

## Running the Frontend

In a separate terminal:

```bash
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173`.

## API Documentation

All responses follow the shape `{ success, message?, data? }`. Protected routes require an `Authorization: Bearer <token>` header.

### Auth

| Method | Endpoint             | Access  | Description                    |
|--------|-----------------------|---------|---------------------------------|
| POST   | `/api/auth/register`  | Public  | Register a new user            |
| POST   | `/api/auth/login`     | Public  | Log in and receive a JWT       |
| GET    | `/api/auth/me`        | Private | Get the current logged-in user |

### Posts

| Method | Endpoint            | Access  | Description                                             |
|--------|----------------------|---------|-----------------------------------------------------------|
| GET    | `/api/posts`         | Public  | List posts (`?search=&category=&sort=latest|oldest&page=&limit=`) |
| GET    | `/api/posts/:id`     | Public  | Get a single post                                         |
| POST   | `/api/posts`         | Private | Create a post                                              |
| PUT    | `/api/posts/:id`     | Private | Update a post (author only)                                |
| DELETE | `/api/posts/:id`     | Private | Delete a post (author only)                                |
| GET    | `/api/posts/mine/all`| Private | Get posts created by the logged-in user                    |

### Comments

| Method | Endpoint                         | Access  | Description                     |
|--------|-----------------------------------|---------|----------------------------------|
| GET    | `/api/posts/:postId/comments`     | Public  | List comments for a post        |
| POST   | `/api/posts/:postId/comments`     | Private | Add a comment to a post         |
| DELETE | `/api/comments/:commentId`        | Private | Delete a comment (owner only)   |

## Authentication Flow

1. User registers or logs in with email/password.
2. Backend verifies credentials (password compared with bcrypt hash) and issues a signed JWT (7-day expiry).
3. Frontend stores the token in `localStorage` and attaches it to every subsequent request via an Axios request interceptor (`Authorization: Bearer <token>`).
4. Protected backend routes run through `authMiddleware.protect`, which verifies the token and attaches the authenticated user to `req.user`.
5. Ownership checks (e.g. editing/deleting a post or comment) compare `req.user._id` against the resource's `author` field before allowing the action.
6. On the frontend, `ProtectedRoute` blocks access to private pages (Create Blog, Edit Blog, My Blogs, Profile) until a user is authenticated, redirecting to `/login` otherwise.

## Testing Checklist

- [ ] User can register
- [ ] User can log in
- [ ] Invalid login is rejected with a clear error
- [ ] JWT authentication persists across page refresh
- [ ] User can create a post
- [ ] User can view all posts and individual post details
- [ ] User can edit their own post
- [ ] User **cannot** edit another user's post (returns 403)
- [ ] User can delete their own post (with confirmation)
- [ ] User can add a comment
- [ ] User can delete their own comment
- [ ] Search returns matching posts by title/content
- [ ] Category filtering works
- [ ] Sorting by latest/oldest works
- [ ] MongoDB stores all data (users, posts, comments) correctly
- [ ] Frontend correctly reflects backend errors (e.g. "Post not found")
- [ ] Protected routes redirect unauthenticated users to login
- [ ] Logout clears the session
- [ ] Responsive design works on mobile, tablet, and desktop widths

## Common Errors and Fixes

**"MongoDB connection error" / server won't start**
Make sure MongoDB is running locally (`mongod`) or that your Atlas `MONGODB_URI` is correct and your IP is whitelisted in Atlas Network Access.

**"CORS error" in the browser console**
Confirm the backend is running on the port referenced by `VITE_API_BASE_URL` (or the Vite proxy target in `vite.config.js`), and that `cors()` is enabled in `server.js` (it is, by default).

**401 Unauthorized on protected requests**
Your token may have expired (7-day expiry) or wasn't sent. Log out and log back in. Check that `localStorage` contains a `token` key.

**"Email already registered"**
Each email can only be used once. Log in instead, or register with a different email.

**Blank post list after seeding**
Re-run `npm run seed` from the `backend` folder — it clears and recreates all collections. Make sure `MONGODB_URI` in `.env` matches the database Studio/Compass is pointing at.

**Port already in use**
Change `PORT` in `backend/.env`, or stop the process currently using port 5000 (or 5173 for the frontend).

## Future Enhancements

- Likes / reactions on posts
- Bookmarks / saved posts
- Richer user profiles (avatar uploads, social links)
- Rich text / Markdown editor for post content
- Image uploads (instead of image URLs)
- Real-time notifications for new comments
- Admin dashboard for moderating posts and comments
- Comment replies (nested comments)
- Email verification on registration
