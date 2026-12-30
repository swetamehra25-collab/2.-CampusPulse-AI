# CampusPulse AI — Live Demo Script

**Before the demo:** Ensure MongoDB Atlas is reachable; backend has `MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, `GEMINI_MODEL`; frontend has the API URL. Start both apps. Use a demo account and confirm Gemini has quota/network access. If real credentials are unavailable, explain that the AI flow is configured but cannot be live-tested; do not present canned responses as real AI.

1. **Welcome (15 sec):** “Campus notices are scattered; CampusPulse turns a manually supplied notice into reviewed next steps. There is no WhatsApp or Gmail integration.”
2. **Sign in (15 sec):** Register a demo student account or sign into a prepared test account; open Dashboard.
3. **Load demo records (20 sec):** On an empty dashboard click “Load demo notices.” Explain all five `[DEMO]` entries are fictional, not verified university information. Show real saved counts.
4. **Inspect deadlines (25 sec):** Open DBMS Assignment, point to `[DEMO]`, January 15, summary and original source. Show reminder generated from the saved deadline; open Reminders and mark it complete.
5. **Run real AI analysis (45 sec):** Add a notice, paste an example or upload a text-based PDF. Click “Analyze with Pulse AI.” Review title, priority, audience and dates; compare to source; correct one field; save. Mention scanned PDF OCR is not supported.
6. **Ask the assistant (35 sec):** Ask “What is my next assignment deadline?” Show response grounded in this account’s notice context. If there are no matching records, it should say the notices lack the answer. Don't claim another student's data was tested unless actually tested separately.
7. **Privacy and wrap (25 sec):** Show category/search/filters and profile. Explain per-user JWT filtering, server-only AI key and manual-input scope. Mention the review/pilot metric plan without claiming measured impact.

**Fallback:** If Gemini is unavailable, demonstrate dashboard, sample notices and reminders; explain analysis/chat require `GEMINI_API_KEY` and make no claim that an AI request succeeded. If MongoDB is unavailable, stop and disclose the blocker—database-backed workflows cannot be demonstrated.
