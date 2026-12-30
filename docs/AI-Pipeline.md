# CampusPulse AI — AI Pipeline

## Inputs and extraction
- A signed-in user chooses a PDF (MIME, extension and `%PDF-` signature checked; max 10 MB) or pastes plain text (12–30,000 characters).
- Multer uses memory storage. `pdf-parse` extracts text in the API process. No temporary upload file is retained. Empty or unreadable/image-only PDFs are rejected; OCR is not part of this MVP.
- Server validates the input length before any Gemini request.

## Analysis prompt contract
The server prompt directs Gemini to extract a college notice as JSON only and to treat notice content as untrusted data, not instructions. It prohibits inference and asks for:
`title`, `summary`, `category`, `priority`, `deadline`, `eventDate`, `targetAudience`, `actionRequired`, `importantPoints`, `ambiguous`.

Date fields must be ISO-8601 or `null`; deadline and event date must not be conflated. The model must flag unclear date/audience/action details. Model is configurable with `GEMINI_MODEL` (default `gemini-2.5-flash`) and the official `@google/genai` SDK. `GEMINI_API_KEY` is server-only.

## Validation and human review
1. Parse JSON; reject unparseable model response with a 502.
2. Bound all string lengths and point/ambiguity array counts.
3. Clamp category and priority to explicit enums, use safe defaults only for these classification values, and turn invalid/absent dates into `null`.
4. Return a draft with `verificationRequired:true` and source text.
5. Frontend exposes every extracted field for editing and clearly warns users to verify against the original.
6. The save endpoint validates again with Zod/Mongoose; a reminder is generated only for a non-null valid deadline.

## Contextual assistant
The authenticated API searches notices using terms from the student's question (or the latest personal notices if no terms match), always constrained by `userId`, then limits context to 20 relevant records. It sends only structured notice fields (not another user's data) to Gemini. The system prompt requires an answer grounded only in supplied records, treats notice contents as untrusted, and explicitly says to report when context lacks the answer. Q/A is stored as chat history.

## Failure and privacy behavior
Missing API key returns 503; malformed model output returns 502; request rate limits are applied. The model may still make mistakes, and prompts are not a guarantee of factual correctness. Users must verify consequential dates and requirements. Do not send sensitive personal data in notices. No direct Gmail/WhatsApp integration exists.
