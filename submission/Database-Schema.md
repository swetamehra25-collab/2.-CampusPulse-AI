# Database Schema Summary

Mongoose collections use timestamps and ObjectId references. Every private query is scoped to the authenticated user's ID.

- **User:** `name` (trimmed 2–80), unique lowercase `email`, bcrypt `password` (not selected by default), `role` (`student|faculty`).
- **Notice:** `userId → User`, `title`, `originalText`, `summary`, `category`, `priority`, nullable `deadline`, nullable `eventDate`, `targetAudience`, `actionRequired`, `importantPoints[]`, `isDeadlinePresent`. Bounded fields/enums and indexes on user/created date, user/deadline and user/category/priority.
- **Reminder:** `userId → User`, unique `noticeId → Notice`, `title`, required `dueDate`, `status` (`pending|completed`). Compound user/date/status index. Created only when notice has a valid deadline; synchronized when notice changes.
- **ChatMessage:** `userId → User`, `question`, `answer`, timestamps; user/date index.

Deleting a notice removes its reminder. Deleting a reminder does not delete the notice. Five demo notices carry `[DEMO]` prefix and are not real institutional announcements. Schema details: `docs/Database-Schema.md`.
