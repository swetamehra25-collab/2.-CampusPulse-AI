# CampusPulse AI — Never Miss What Matters

An AI-assisted campus notice and deadline organizer. Students and faculty can paste notice text or upload a PDF, review Gemini-extracted details, save notices, track deadline reminders and ask questions grounded in their own saved notices.

> AI summaries and dates require verification against the original notice. Sample data is fictional and labeled `[DEMO]`. This MVP has no automatic WhatsApp, Gmail, LMS or college-system integration.

## The problem and root cause
Campus announcements are spread across different channels, while students manually find, interpret and remember details. The root cause is the absence of an intelligent centralized information-management system that transforms announcements into structured, searchable and actionable tasks. See [RCA](docs/RCA-Report.md).

## Features
- Student/faculty registration, login and protected pages (bcrypt + JWT).
- PDF upload (≤10 MB) and manual text input; server-side text extraction.
- Real Gemini analysis behind server-only API key; editable review stage.
- MongoDB-backed notices, search/filters and dashboard statistics.
- Deadline reminders created only when a valid deadline is saved; complete/edit/delete.
- Contextual AI chat constrained to the authenticated user's notice context.
- Responsive dashboard, notice detail, profile and clearly labeled fictional sample set.

## Stack and architecture
- **Frontend:** React 19, Vite, JavaScript, React Router, Axios, Lucide React, CSS.
- **Backend:** Node.js ES modules, Express, Mongoose, Zod, Multer, pdf-parse.
- **Database:** MongoDB Atlas.
- **AI:** Google Gemini using `@google/genai`; model configurable via `GEMINI_MODEL` (default `gemini-2.5-flash`).
- **Security:** bcryptjs, JWT, CORS allow list, input validation, rate limits, per-user data queries.

See [architecture](docs/Architecture.md), [API reference](docs/API-Documentation.md), [data model](docs/Database-Schema.md) and [AI flow](docs/AI-Pipeline.md).

## Folder structure
```text
client/                 React + Vite frontend
  src/App.jsx            Routes, landing page, auth and app shell
  src/Pages.jsx          Dashboard and authenticated feature pages
  src/components/        Sidebar, notice cards, protected route, toast
  src/context/           Auth and toast state
server/                 Express API
  src/models/            User, Notice, Reminder, ChatMessage
  src/routes/            Auth, notices, reminders, AI, dashboard
  src/services/          Gemini integration
  src/middleware/        JWT and centralized errors
docs/                    Design and RCA documents
submission/              Judge-ready hackathon materials
```

## Requirements
Node.js 20+ and npm. A MongoDB Atlas database (or compatible MongoDB), Google AI Studio Gemini API key, and network access are required for full database/AI workflows. No credentials are included.

## Configure environment
1. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`, a long random `JWT_SECRET`, `GEMINI_API_KEY`, and optionally `GEMINI_MODEL`.
2. Copy `client/.env.example` to `client/.env`. Set `VITE_API_URL=http://localhost:5000/api` for local work.
3. MongoDB Atlas: allow the backend host in network access and create a database user with only the needed database privileges.
4. Obtain a Gemini key from Google AI Studio. Keep it only in `server/.env`; never add it to frontend environment variables or commit it.

## Install and run
From the repository root:
```sh
npm install
npm install --prefix server
npm install --prefix client
npm run dev
```
Frontend: `http://localhost:5173`; API: `http://localhost:5000/api/health`. To run individually, use `npm run dev --prefix server` and `npm run dev --prefix client` in separate terminals. API health does not prove MongoDB is connected; inspect backend startup output for database connection status.

## Typical workflow
Register or log in → add notice → paste text/upload PDF → analyze with Gemini → verify/edit all fields → save → view dashboard/reminder → ask the assistant. For a demo, select **Load demo notices** on an empty dashboard; records are fictional and marked `[DEMO]`.

## Tests and build
```sh
npm test
npm run build
npm run pitch
```
Verified locally: all 7 backend/frontend tests passed, the frontend production build succeeded, dev API/frontend HTTP smoke checks passed, the PowerPoint archive validated, and both npm dependency audits reported zero vulnerabilities. MongoDB-backed registration, PDF/Gemini analysis, persistence and cross-account isolation were not end-to-end tested because external credentials are not present.

## Deployment
- **Vercel:** deploy `client/`; set `VITE_API_URL` to the Render API URL. `client/vercel.json` configures SPA routing.
- **Render:** create a web service using `server/render.yaml`; set `MONGODB_URI`, `GEMINI_API_KEY`, and `CLIENT_ORIGIN` (the deployed frontend origin). Render can generate `JWT_SECRET`.
- **MongoDB Atlas:** configure database user and network access for Render; use TLS connection string.
- Verify `/api/health`, registration, notice analysis, persistence and CORS after deploying. No deployment has been performed and no live URL is claimed.

## Hackathon package
- [RCA report](docs/RCA-Report.md)
- [Three-minute pitch](submission/Pitch-Deck.md)
- [PowerPoint pitch deck](submission/CampusPulse-AI-Pitch.pptx) (regenerate with `npm run pitch`)
- [Demo script](submission/Demo-Script.md)
- [Submission checklist](submission/Hackathon-Submission-Checklist.md)
- [Future scope](submission/Future-Scope.md)

## Limitations
Scanned image PDFs are not OCR'd. AI output can be inaccurate and must be reviewed. Gemini/MongoDB require user-supplied credentials. The app does not ingest email, WhatsApp or institutional systems automatically. Pilot impact metrics are proposed, not measured.
