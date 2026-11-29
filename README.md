# FinanceCalc.app

AI-assisted financial planning platform: **Next.js 16 (React 19)** frontend + **FastAPI** backend, with Firebase Auth/Firestore for accounts, saved calculations, and goals.

## Repository layout

```
frontend/   Next.js app (calculators, dashboard, AI decide, learn, pro)
backend/    FastAPI API (calculators, AI orchestration, decision, scenarios, user, contact, FX)
firebase/   Firestore security rules
*.html/js/css (root)  Legacy static calculators from the first iteration (kept for reference)
GLOBAL_EXPANSION_ROADMAP.md  Business + technical strategy
```

## Requirements

- Node.js 20+ (CI uses 22)
- Python 3.11+
- A Firebase project (for auth/dashboard)
- Optional: OpenAI / Anthropic key (AI), ExchangeRate-API key (FX), Resend key (contact email)

## Local development

### 1. Backend

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    |    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env      # then fill in keys you have
uvicorn app.main:app --reload --port 8000
```

Health check: http://localhost:8000/api/health -> `{"status":"ok"}`
API docs: http://localhost:8000/docs

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
npm run dev
```

App: http://localhost:3000

> `NEXT_PUBLIC_*` values are inlined at **build time**. Changing them requires a rebuild/restart.

## Environment variables

### Frontend (`frontend/.env.local`)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Backend origin, no `/api` suffix (e.g. `https://financecalc-api.onrender.com`) |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase web config |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase web config |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional Google Analytics (`G-XXXXXXXXXX`) |

Firebase config can be blank: calculators still work; only login/dashboard need it.

### Backend (`backend/.env`)

See `backend/.env.example` for the full list. Most important for production:

| Variable | Purpose |
|---|---|
| `ALLOWED_ORIGINS` | Comma-separated frontend origins allowed by CORS (e.g. `https://financecalc.app,https://www.financecalc.app`) |
| `ALLOWED_HOSTS` | Comma-separated hosts accepted by the API (e.g. `financecalc-api.onrender.com`) |
| `OPENAI_API_KEY` / `CLAUDE_API_KEY` | AI assistant + decision features |
| `EXCHANGE_RATE_API_KEY` | Currency/exchange endpoints |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form email |
| `FIREBASE_CREDENTIALS_JSON` or `FIREBASE_CREDENTIALS_PATH` | Firebase Admin (token verification + Firestore) |
| `FIREBASE_PROJECT_ID` | Firebase project id |

## Deploy

### Frontend -> Vercel

1. Import the repo in Vercel, set **Root Directory** to `frontend`.
2. Framework preset: Next.js (auto-detected). Build `npm run build`, output default.
3. Add all `NEXT_PUBLIC_*` variables in Project Settings -> Environment Variables.
4. Deploy. Then set `NEXT_PUBLIC_API_BASE_URL` to the deployed backend URL and redeploy.

### Backend -> Render (Blueprint) or Docker host

**Render (one-click blueprint):** the repo includes `render.yaml`.

1. Render -> New -> Blueprint -> select this repo.
2. Fill the `sync:false` secrets in the dashboard (`ALLOWED_ORIGINS`, `ALLOWED_HOSTS`, API keys, Firebase JSON).
3. Set `ALLOWED_ORIGINS` to your Vercel URL and `ALLOWED_HOSTS` to the Render host.

**Any Docker host (Fly/Railway/Cloud Run):**

```bash
cd backend
docker build -t financecalc-api .
docker run -p 8000:8000 --env-file .env financecalc-api
```

The container listens on `$PORT` (default 8000) and exposes `/api/health` for probes.

### CORS / host checklist after deploy

- Backend `ALLOWED_ORIGINS` contains the exact frontend origin (scheme + host, no trailing slash).
- Backend `ALLOWED_HOSTS` contains the backend host.
- Frontend `NEXT_PUBLIC_API_BASE_URL` points to the backend origin.
- Firestore rules deployed: `firebase deploy --only firestore:rules`.

## Verification

```bash
# Backend
curl http://localhost:8000/api/health
curl -X POST http://localhost:8000/api/emi \
  -H "Content-Type: application/json" \
  -d '{"principal":500000,"annual_interest_rate":11.5,"tenure_months":60}'

# Frontend
cd frontend && npm run lint && npm run build
```

CI (`.github/workflows/ci.yml`) runs frontend lint+build and a backend import/health smoke test on every push/PR.

## Notes

- Root-level static HTML/JS/CSS calculators are legacy. The active product lives in `frontend/` + `backend/`.
- `GLOBAL_EXPANSION_ROADMAP.md` is strategy; multi-region, billing, KYC, and country packs are future work, not implemented yet.
