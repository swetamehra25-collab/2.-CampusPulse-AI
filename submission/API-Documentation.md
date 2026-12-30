# API Quick Reference

Base URL: `http://localhost:5000/api`. JSON shape: `{success,data,message}`. Private endpoints need `Authorization: Bearer <JWT>`.

| Method | Path | Purpose |
|---|---|---|
| POST | `/auth/register` | Create student/faculty account (`name,email,password,role?`) |
| POST | `/auth/login` | Return JWT and user (`email,password`) |
| GET | `/auth/me` | Current authenticated profile |
| PATCH | `/auth/me` | Change profile name |
| POST | `/notices/analyze` | Analyze `text` or PDF multipart (`file`, ≤10 MB) with Gemini; returns editable draft |
| POST | `/notices` | Save reviewed notice; create reminder if deadline exists |
| GET | `/notices?q=&category=&priority=&page=&limit=` | Search/filter own notices |
| GET | `/notices/:id` | Get owned notice |
| PUT | `/notices/:id` | Update notice and synchronize reminder |
| DELETE | `/notices/:id` | Delete notice and linked reminder |
| POST | `/notices/demo` | Idempotently load five labeled fictional examples |
| GET | `/reminders` | List own reminders |
| PUT | `/reminders/:id` | Change status/title/due date |
| DELETE | `/reminders/:id` | Delete own reminder only |
| POST | `/ai/chat` | Ask a question grounded in own notice context |
| GET | `/dashboard/stats` | Live notice/reminder counts and overview lists |
| GET | `/health` | API process health |

Categories: Assignment, Examination, Event, Scholarship, Internship, Placement, General Announcement, Other. Priority: High, Medium, Low. Dates are ISO strings or null. Common errors: 400 invalid input, 401 auth, 404 missing/not owned, 409 duplicate email, 413 too-large input, 429 rate limit, 503 Gemini not configured, 502 invalid AI output. Full request details are in `docs/API-Documentation.md`.
