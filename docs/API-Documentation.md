# CampusPulse AI — API Documentation

Base URL locally: `http://localhost:5000/api`. Responses use `{ "success": boolean, "data": ..., "message": ... }`. Private routes require `Authorization: Bearer <JWT>`. Dates are ISO-8601 strings or `null` where noted. Errors use a useful `message` and a 4xx/5xx status.

## Authentication
| Method | Path | Auth | Request | Result |
|---|---|---|---|---|
| POST | `/auth/register` | No | `{name,email,password,role?}`; role `student` or `faculty` | 201, `{token,user}` |
| POST | `/auth/login` | No | `{email,password}` | 200, `{token,user}` |
| GET | `/auth/me` | Yes | — | Current user |
| PATCH | `/auth/me` | Yes | `{name}` | Updated profile |

Passwords require 8–72 characters and are hashed with bcrypt. Email is normalized to lowercase.

## Notices
| Method | Path | Request / result |
|---|---|---|
| POST | `/notices/analyze` | Multipart `file` (PDF ≤10 MB) and/or `text` (≤30,000 chars). Returns editable AI draft, `originalText`, `verificationRequired:true`. Requires configured Gemini. |
| POST | `/notices` | Save reviewed notice fields: `title`, `originalText`, `summary`, `category`, `priority`, `deadline`, `eventDate`, `targetAudience`, `actionRequired`, `importantPoints`. Creates a reminder only for a valid deadline. |
| GET | `/notices?q=&category=&priority=&page=&limit=` | User-scoped search/filter, default 30 records, limit max 60; returns notices and pagination. |
| GET | `/notices/:id` | Get a caller-owned notice. |
| PUT | `/notices/:id` | Replace editable fields; updates or removes the linked pending reminder to match deadline. |
| DELETE | `/notices/:id` | Delete caller-owned notice and linked reminder. |
| POST | `/notices/demo` | Idempotently load five clearly prefixed `[DEMO]` sample notices and reminders for the caller. Not sourced from a real institution. |

Allowed categories: Assignment, Examination, Event, Scholarship, Internship, Placement, General Announcement, Other. Priority: High, Medium, Low. Dates absent from a notice remain `null`.

## Reminders
| Method | Path | Request / result |
|---|---|---|
| GET | `/reminders` | Caller-owned reminders sorted by due date, with notice metadata. |
| PUT | `/reminders/:id` | Strict partial update `{status?,title?,dueDate?}`; status is `pending` or `completed`. |
| DELETE | `/reminders/:id` | Delete only this user's reminder; notice remains. |

## AI, dashboard and health
| Method | Path | Request / result |
|---|---|---|
| POST | `/ai/chat` | `{question}`; retrieves only caller-owned notice context and returns `{answer,messageId,contextCount}`. AI requests have an additional rate limit. |
| GET | `/dashboard/stats` | Live MongoDB counts plus recent notices, category distribution and future events. |
| GET | `/health` | Public API process health response. Does not verify MongoDB connectivity. |

## Status/error conventions
- `200` success; `201` created; `400` invalid input/PDF; `401` missing/invalid JWT; `404` resource missing or not owned; `409` duplicate email; `413` text too large; `429` rate limit; `502` invalid AI response; `503` missing Gemini configuration; `500` sanitized server failure.
- CORS origins come from comma-separated `CLIENT_ORIGIN`; local default is `http://localhost:5173`.
