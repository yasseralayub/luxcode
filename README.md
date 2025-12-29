# Luxcode (MVP) — Digital Menu + QR + Orders + Dashboard

This is a **ready-to-run MVP** for a platform like EasyMenu:
- Marketing site
- Customer menu page (QR link)
- Restaurant dashboard (manage categories/items)
- Orders + bookings
- WhatsApp + email notifications (basic)

## Contact defaults (edit anytime)
- WhatsApp: **0506572881** → international digits: **966506572881**
- Email: **shoppingksa507@gmail.com**

WhatsApp Click-to-Chat format (official): `https://wa.me/<number>` where `<number>` is international digits **without** `+` or separators.  
Source: WhatsApp Help Center. https://faq.whatsapp.com/5913398998672934

## Tech
- Frontend: Next.js (App Router)
- Backend: Node.js (Express) + Prisma ORM
- DB: SQLite by default (easy local dev). Optional Postgres via Docker.

## Quick start (local)
### 1) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run db:push
npm run dev
```

### 2) Frontend
```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Open:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000/health

## Free hosting options
- GitHub Pages is for static sites (marketing). Docs: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- Cloudflare Pages Git integration docs: https://developers.cloudflare.com/pages/get-started/git-integration/

(For the full dashboard + API, deploy the backend on Render/Railway/Fly and point the frontend `NEXT_PUBLIC_API_BASE` to it.)

---

## Project structure
- `frontend/` Next.js app (marketing, auth, dashboard, customer menu)
- `backend/` Express API + Prisma
- `docker-compose.yml` optional Postgres

## Notes
- OTP is implemented for MVP using a dev "SMS simulator" (logs OTP to server console).
  Replace `sendSms()` in `backend/src/otp.ts` with your SMS provider when ready.
- Email sending uses SMTP via Nodemailer. If you don't configure SMTP, emails will be logged instead.
