# CampusPulse AI — Database Schema

MongoDB Atlas collections use Mongoose timestamps (`createdAt`, `updatedAt`). ObjectId references are validated by Mongoose. All user-facing list/detail queries filter on the authenticated `userId`.

## User
| Field | Type / constraints |
|---|---|
| name | String, trimmed, required, 2–80 chars |
| email | String, unique, lowercase, trimmed, required |
| password | String, bcrypt hash, required, selected only for credential check |
| role | `student` or `faculty`, default `student` |

Unique index on email. Plaintext passwords are never persisted.

## Notice
| Field | Type / constraints |
|---|---|
| userId | ObjectId → User, required, indexed |
| title | String, required, trimmed, max 180 |
| originalText | String, required, max 30,000 |
| summary | String, required, max 1,800 |
| category | Enum: Assignment, Examination, Event, Scholarship, Internship, Placement, General Announcement, Other |
| priority | Enum: High, Medium, Low |
| deadline / eventDate | Date or null; kept distinct |
| targetAudience | String, max 300 |
| actionRequired | String, max 600 |
| importantPoints | String array, up to 12 items |
| isDeadlinePresent | Boolean derived from validated deadline |

Indexes: `{userId, createdAt desc}`, `{userId, deadline}`, `{userId, category, priority}`.

## Reminder
| Field | Type / constraints |
|---|---|
| userId | ObjectId → User, required, indexed |
| noticeId | ObjectId → Notice, required, unique (one generated reminder per notice) |
| title | String, required, max 180 |
| dueDate | Date, required |
| status | `pending` or `completed`, default `pending` |

Index: `{userId, dueDate, status}`. Created when a saved notice has a validated deadline. If a notice deadline is edited/removed, its reminder is synchronized/removed. A user can independently delete a reminder.

## ChatMessage (chat history)
| Field | Type / constraints |
|---|---|
| userId | ObjectId → User, required, indexed |
| question | String, required, max 1,200 |
| answer | String, required, max 5,000 |

Index: `{userId, createdAt desc}`. The current chat UI keeps the conversation in the browser session; this collection records each successful Q/A for future history features.

## Ownership and lifecycle
No database query accepts a client-provided user ID. The authenticated JWT subject determines `userId`. Notice deletion explicitly deletes its reminder. Demo notices have `[DEMO]` titles and are inserted idempotently per user. Sample records are not official campus announcements.
