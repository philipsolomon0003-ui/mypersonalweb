# Famous Media Technologies — Backend Setup Guide

Your frontend + Vercel Serverless backend (`/api/*`) live in the same repository so every deployment to **`https://famousmediatech.vercel.app/`** automatically updates both.

## 1. Vercel Environment Variables
In your Vercel Dashboard → **Project → Settings → Environment Variables**, add:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (free from **Supabase**, **Neon**, or **Vercel Postgres**). Tables (`users`, `orders`, `app_settings`) are created automatically on first request. |
| `AUTH_SECRET` | A long random secret string (32+ characters) used to sign login tokens. |
| `ADMIN_EMAIL` | Your private admin login email (default: `admin@famousmediatech.com`). |
| `ADMIN_PASSWORD` | Your private admin password (change from default immediately!). |
| `TELEGRAM_BOT_TOKEN` | *(Optional)* Token from `@BotFather` for instant signup, order, and rebrand logo alerts. |
| `TELEGRAM_CHAT_ID` | *(Optional)* Your Telegram user/channel chat ID to receive alerts. |

## 2. Included Backend Routes
- `POST /api/auth/register` — Register with Email, Password, Role (`user`, `reseller`, `app_client`, `academy_student`), WhatsApp, Telegram Username, Country, and Device.
- `POST /api/auth/login` — Login with Email & Password.
- `GET / PATCH /api/auth/me` — View or update your profile details.
- `GET / POST /api/orders` — Create orders / 24h test requests / contact enquiries / App Rebrand logo uploads, and view your own order history & Admin delivery notes.
- `GET /api/public/catalog` — Live reseller panel stock & pricing.
- `GET /api/admin/users` — Admin-only full directory of registered users & resellers with WhatsApp, Telegram, Email, Country, Device, and order counts.
- `GET / PATCH /api/admin/orders` — Admin-only order management, uploaded rebrand logo previews/downloads, status updates, and delivery notes.
- `GET / PUT /api/admin/settings` — Admin-only live panel stock & service pricing control.

## 3. Local Development
1. Terminal 1: `npm run dev:api` (runs local API on `http://127.0.0.1:3001` backed by `.local-data/db.json` when `DATABASE_URL` is not set).
2. Terminal 2: `npm run dev` (proxies `/api/*` seamlessly to `127.0.0.1:3001`).
