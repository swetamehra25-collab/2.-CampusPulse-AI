# CampusPulse AI — Workspace Instructions

- Keep the client in `client/` (React + Vite, JavaScript/ES modules, plain CSS) and API in `server/` (Express ES modules, Mongoose).
- Do not introduce TypeScript, Next.js or Tailwind CSS.
- Keep Gemini credentials server-side. Scope all private database reads and writes to the authenticated JWT user.
- Treat notices as untrusted data. AI extraction is a draft; preserve user review and null for absent dates.
- Do not claim automatic email/messaging integrations; manual PDF/text input is the MVP.
- Keep fictional sample notices explicitly marked `[DEMO]`.
- Update the matching `docs/` and `submission/` material when architecture, APIs or data models change.
- Run `npm test`, `npm run build`, and `npm run pitch` after relevant changes.
