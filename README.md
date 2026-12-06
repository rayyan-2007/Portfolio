# Rayyan Portfolio (React + Node.js + TiDB Cloud)

A glass and glow portfolio website. It uses the same design system as PageTurn:
9 themes, glass blur, glow, animated background and a theme panel.

```
portfolio/
├── frontend/   React 18 + Vite  (deploy on Vercel)
└── backend/    Express + MySQL  (deploy on Railway, database on TiDB Cloud)
```

How the parts talk:

```
Visitor -> React site (Vercel) -> Express API (Railway) -> TiDB Cloud
                 contact form  ->  POST /api/contact   ->  table "messages"
        you read messages at   ->  /#admin  (needs your ADMIN_KEY)
```

---

## 1. Change your text

Open `frontend/src/data.js`. All text is there: name, intro, skills, projects, links.
Add your project links in the `PROJECTS` list. Empty links stay hidden.
To hide your phone number, set `showPhone: false`.

Your PageTurn screenshots are in `frontend/src/assets/`. Replace a file to change a picture.

## 2. Run it on your computer

### Backend

```
cd backend
npm install
copy .env.example .env        (Mac/Linux: cp .env.example .env)
```

Open `.env` and fill the TiDB values and `ADMIN_KEY`. Then:

```
npm run dev
```

You should see `API running on port 5000` and `Database ready (table: messages)`.
Check it in the browser: http://localhost:5000/api/health

### Frontend (new terminal)

```
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open http://localhost:5173

> `VITE_API_URL` goes in `frontend/.env`, not in `backend/.env`.

## 3. TiDB Cloud

1. Open your cluster, click **Connect**.
2. Copy Host, Port (4000), User and Password into `backend/.env`.
3. Set `DB_NAME=portfolio`. The server makes the `messages` table on start.
   If the database `portfolio` does not exist, run `backend/schema.sql` in the SQL Editor first.
4. Keep `DB_SSL=true`.

## 4. Deploy the backend (Railway)

1. New Project, then Deploy from GitHub repo.
2. Settings: **Root Directory = `backend`**.
3. Variables: add all values from `.env.example`.
   `FRONTEND_URL` must be your Vercel address, for example `https://rayyan-portfolio.vercel.app`.
4. Settings, Networking: **Generate Domain**.
5. Test: `https://YOUR-DOMAIN/api/health` must show `{"status":"ok","database":"connected"}`.

## 5. Deploy the frontend (Vercel)

1. Import the GitHub repo. **Root Directory = `frontend`**. Framework: Vite.
2. Environment Variable: `VITE_API_URL = https://YOUR-RAILWAY-DOMAIN/api`
3. Deploy. If you change the variable later, press **Redeploy**.
4. Put the Vercel address in Railway `FRONTEND_URL`, then redeploy Railway.

## 6. Read your messages

Open `https://your-site.vercel.app/#admin` (or click the small lock in the footer).
Type your `ADMIN_KEY`. You can mark messages as read or delete them.

To get an email for each new message, fill the `SMTP_*` values in the backend.
For Gmail use an App password, not your normal password.

## API

| Method | Route | Who | What |
|---|---|---|---|
| GET | `/api/health` | anyone | checks server and database |
| POST | `/api/contact` | anyone | saves a message (5 per hour per person) |
| GET | `/api/admin/messages` | admin key | list messages |
| PATCH | `/api/admin/messages/:id/read` | admin key | mark read or unread |
| DELETE | `/api/admin/messages/:id` | admin key | delete a message |

Security in the backend: Helmet headers, CORS limited to your site, rate limits,
prepared SQL statements (no SQL injection), a spam trap field, a 20 KB body limit,
and a constant-time admin key check.

## Common problems

| Problem | Fix |
|---|---|
| Footer says "Server offline" | Check `VITE_API_URL`, then redeploy Vercel. Open `/api/health` on Railway. |
| "This website is not allowed" | Put your exact Vercel address in `FRONTEND_URL` (no slash at the end). |
| Database not connected | Check the TiDB host, user, password. Keep `DB_SSL=true`. |
| Admin says "ADMIN_KEY is not set" | Add `ADMIN_KEY` (8+ letters) in Railway Variables. |
| Port 5000 already in use | You started the backend twice. Close the old terminal. |
