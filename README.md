# AWS Student Community Day Haryana — Ticketing System

Full-stack registration, payment, QR ticket, email, and check-in system.

## Project Structure
```
ticketing/
├── backend/   — Node.js + Express API
└── frontend/  — HTML/CSS/JS pages
```

## Quick Setup

### 1. Database (Neon.tech — free)
1. Go to https://neon.tech and create a free project
2. Copy the connection string
3. Run `backend/db/schema.sql` in the Neon SQL editor

### 2. Configure Environment
```bash
cd backend
cp .env.example .env
# Edit .env with your actual values:
# - DATABASE_URL (from Neon)
# - CASHFREE_APP_ID + CASHFREE_SECRET_KEY (from cashfree.com)
# - RESEND_API_KEY (from resend.com)
# - JWT_SECRET + QR_HMAC_SECRET (generate random strings)
```

### 3. Run Locally
```bash
cd backend
npm install
npm run dev       # runs on http://localhost:3000
```
Open `frontend/register.html` in browser (via your existing local server on :8080)

### 4. Deploy

**Backend → Railway**
1. Push `ticketing/backend/` to a GitHub repo
2. Connect repo to https://railway.app
3. Add all environment variables in Railway dashboard
4. Railway auto-deploys on push

**Frontend → Vercel**
1. Push `ticketing/frontend/` to GitHub
2. Connect to https://vercel.com (static site, no build step)
3. Set `API` base URL in each frontend page to your Railway backend URL

**Database → Neon (already cloud-hosted)**

## Default Admin Login
- Username: `admin`
- Password: `admin123`
⚠️ **Change this immediately** via direct DB query after first login:
```sql
UPDATE volunteers SET password = '$NEW_BCRYPT_HASH' WHERE username = 'admin';
```

## Pages
| URL | Purpose |
|-----|---------|
| `/register.html` | Attendee registration form |
| `/success.html`  | Post-payment confirmation |
| `/checkin.html`  | Event day QR scanner (volunteers) |
| `/admin.html`    | Admin dashboard |

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Volunteer/admin login |
| POST | `/api/register` | Create registration + Cashfree order |
| POST | `/api/webhook/cashfree` | Payment webhook (Cashfree → server) |
| GET  | `/api/webhook/verify?order=ID` | Poll payment status |
| GET  | `/api/checkin/:token` | Verify QR token |
| POST | `/api/checkin/:token` | Mark checked in |
| GET  | `/api/admin/stats` | Dashboard stats |
| GET  | `/api/admin/tickets` | Ticket list with search/filter |

## Cashfree Setup
1. Register at https://www.cashfree.com
2. Create a payment gateway
3. Get App ID + Secret Key from dashboard
4. Set `CASHFREE_ENV=TEST` for sandbox testing
5. Add webhook URL: `https://your-backend.railway.app/api/webhook/cashfree`

## Resend Setup
1. Register at https://resend.com
2. Add and verify your domain
3. Get API key
4. Set `FROM_EMAIL=tickets@yourdomain.in`
