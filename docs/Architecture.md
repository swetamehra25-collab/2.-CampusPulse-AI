# CampusPulse AI — System Architecture

## Component architecture
```mermaid
flowchart TD
  U[Student / Faculty] -->|HTTPS browser| FE[React + Vite frontend]
  FE -->|JSON / multipart REST + JWT| API[Express REST API]
  API --> AUTH[Authentication middleware]
  AUTH --> ROUTES[Validated API routes]
  ROUTES --> DB[(MongoDB Atlas via Mongoose)]
  ROUTES --> AI[Gemini service · @google/genai]
  ROUTES --> PDF[PDF text extraction · pdf-parse]
  AI --> ROUTES
  PDF --> ROUTES
  ROUTES -->|JSON response| FE
  FE --> VIEW[Dashboard · notices · reminders · assistant]
```

## Notice-processing and AI flow
```mermaid
flowchart LR
  INPUT[PDF or pasted text] --> EXTRACT[PDF text extraction]
  EXTRACT --> VALIDATE[Backend input and file validation]
  VALIDATE --> GEMINI[Gemini API · server-side key]
  GEMINI --> JSON[Structured JSON draft]
  JSON --> CHECK[Schema, enum and date validation]
  CHECK --> REVIEW[User review and edits]
  REVIEW --> DB[(MongoDB Atlas)]
  DB --> DASH[Dashboard and notice feed]
  DB --> REM[Deadline reminders]
  DB --> CHAT[User-scoped chat context]
```

## Communication and trust boundaries
- Browser routes use React Router. Axios sends JSON or multipart requests to `VITE_API_URL` and attaches a JWT from browser storage. The Gemini key is never sent to the browser.
- Express applies CORS allow-listing, JSON size limits, general rate limiting, stricter AI rate limiting and JWT authentication on private API groups.
- Mongoose queries are scoped to the authenticated user ID. Notice references on reminders are populated only after querying the caller's reminder.
- PDF upload uses Multer memory storage (10 MB maximum), checks the PDF MIME type, extension and signature, then extracts text. No temporary file is written. Image-only PDFs can produce no text and are rejected with a helpful message.
- Gemini output is parsed and constrained to allowed categories, priorities, date/null values and bounded strings/arrays. User review happens before the saved-notice endpoint.
- MongoDB stores password hashes only. JWTs expire after seven days.

## Deployment topology
- Frontend: Vercel static build from `client/`; SPA rewrite in `client/vercel.json`.
- API: Render Node service from `server/`; health check `/api/health`; configuration in `server/render.yaml`.
- Database: MongoDB Atlas connection string in Render environment variables.
- Browser origin must be set as `CLIENT_ORIGIN`; API base URL as Vercel `VITE_API_URL`.
- HTTPS and valid production secrets are required. No deployment has been performed from this workspace.
