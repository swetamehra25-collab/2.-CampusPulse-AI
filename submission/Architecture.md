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

## Communication and security
React Router pages send JSON/multipart requests using Axios with JWT bearer auth. Express applies CORS allow-listing, JSON limits, general/AI rate limits and authentication on private routes. Mongoose data queries are scoped by JWT user ID. PDFs are buffered in memory (10 MB maximum), validated and extracted without temporary disk files. Gemini credentials remain on the server. AI JSON is constrained and displayed as an editable draft; users verify details before saving.

## Deployment topology
Vercel builds `client/` (SPA rewrite included); Render runs `server/` using `server/render.yaml`; MongoDB Atlas provides persistence. Configure `VITE_API_URL`, `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL` and production `CLIENT_ORIGIN`. HTTPS is required. Deployment has not been performed from this workspace.
