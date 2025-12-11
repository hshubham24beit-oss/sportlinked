# SportsLinked

Full-stack sports social network (Sports LinkedIn style) built with **React + TailwindCSS** on the frontend and **Node.js + Express + MongoDB** on the backend. Includes JWT auth, feed sorting (newest + most boosted), reels with silent autoplay, tournaments, sponsorship cards, notifications, and media uploads.

## Quick start

```bash
npm install
cd server && npm install
```

Create `.env` at the repo root (copy `env.example`):

```
VITE_API_URL=http://localhost:5000/api
PORT=5000
CLIENT_URL=http://localhost:5173
API_URL=http://localhost:5000
MONGODB_URI=mongodb://127.0.0.1:27017/sportslinked
JWT_SECRET=super-secret-key-change-me
UPLOAD_DIR=uploads
```

Run backend then frontend:

```bash
npm run dev:server   # starts Express on :5000 with MongoDB
npm run dev          # starts Vite on :5173 with proxy to /api
```

Build for production:

```bash
npm run build        # frontend static build to dist/
npm --prefix server start
```

## Features

- Dark, responsive UI with modern cards and smooth hover/transitions
- Home feed with performance highlights, reels (silent autoplay), tournaments, sponsorship shoutouts
- Interaction buttons on every card: comment, boost, connect, share
- Auth pages: login, signup, forgot password
- Profile page: bio, stats, achievements, reels, match history
- Create Post: text, image upload, reel upload, tag players/tournaments
- Search players, tournaments, teams
- Suggested players & notifications sidebars
- Backend: JWT auth, MongoDB models (Users, Posts, Reels, Tournaments, Comments, Likes, Notifications), CRUD APIs, media upload endpoint (multer), feed sorting by newest + boosts
- Ready for deployment with environment variables and API/DB wiring

## Project structure

- `/src` — React app (pages, cards, layout, auth context, API client)
- `/server` — Express API (`/api`), Mongo models, routes, middleware
- `/uploads` — media upload target (auto-created)
- `env.example` — sample env vars for both client/server

## Notes

- Vite dev server proxies `/api` to the backend port for local dev.
- Reels autoplay silently (`muted`, `playsInline`, `loop`) to mimic Instagram/LinkedIn behavior.
- If the API is offline, the UI gracefully falls back to mock data.
