# Song Mood — Full Stack Project (with Register & Login)

Reconstructed from your recorded session + Register/Login added as required.

## What's inside
- **Backend** (Node + Express + MongoDB + Mongoose): song upload/list API (ImageKit storage) + auth API (register/login with bcrypt + JWT)
- **Frontend** (React + Vite + React Router): `Register`, `Login`, `Admin` (add song), `FacialExpression` (mood-filtered song list)

## Folder structure
```
Backend/
  server.js
  src/
    app.js
    db/db.js
    model/songs.model.js
    model/user.model.js
    controller/song.controller.js
    controller/auth.controller.js
    router/songs.router.js
    router/auth.router.js
    storage/imagekit.js
Frontend/
  src/
    main.jsx
    App.jsx
    Components/Register.jsx
    Components/Login.jsx
    Components/Admin.jsx
    Components/FacialExpression.jsx
```

## Setup

### 1. Backend
```bash
cd Backend
npm install
cp .env.example .env
# fill in MONGODB_URL, JWT_SECRET, and your ImageKit keys (imagekit.io dashboard)
npm run dev
```
Runs on `http://localhost:8000`.

### 2. Frontend
```bash
cd Frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`. Visit `/register` to create an account, then `/login`.
After logging in you land on the mood-based song list (`/`), and `/admin` lets you add songs.

## API routes
| Method | Route          | Body                                    |
|--------|----------------|------------------------------------------|
| POST   | /auth/register | `{ name, email, password }`              |
| POST   | /auth/login    | `{ email, password }`                    |
| POST   | /song          | form-data: `title, artist, mood, file`   |
| GET    | /song          | —                                         |

## Notes
- This was rebuilt from screen-recording frames of your session, matching the file/folder
  names and code style seen there (`song.controller.js`, `songs.router.js`, `songs.model.js`,
  `db.js`, ImageKit upload flow, the `"Sab fields bharo aur ek song file choose karo"`
  validation message, etc.). If your real project differs in small ways, upload it and
  I'll adjust this to match exactly.
- Passwords are hashed with bcrypt; JWTs expire in 7 days by default.
