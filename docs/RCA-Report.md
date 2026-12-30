# CampusPulse AI — Root Cause Analysis

**Tagline:** Never Miss What Matters.  
**Challenge:** Solving real personal and community challenges with full-stack technology and AI.

## Problem statement
Students receive academic and campus updates through disconnected sources such as PDFs, email, messaging groups, notice boards and faculty announcements. They must notice, interpret and remember action items themselves. This creates a risk that useful information—especially deadlines and eligibility details—is overlooked. No verified loss or missed-deadline rate is asserted in this report.

## Why it matters
A missed or misunderstood announcement can affect a student's ability to plan, submit work on time or learn about an opportunity. Repeated manual checking adds friction and makes it harder to prioritize. The challenge is not simply the number of messages; it is turning unstructured messages into dependable next steps.

## 5 Whys
1. **Why do students miss important college announcements?** Important updates are distributed across multiple platforms and are not always noticed.
2. **Why are updates difficult to track?** Students have to manually check different communication channels.
3. **Why does manual checking create problems?** Information is scattered and students cannot easily identify urgent updates.
4. **Why is important information not organized?** There is no centralized system that automatically extracts, categorizes and prioritizes announcements.
5. **Why is a centralized system necessary?** Information is not automatically transformed into structured, searchable and actionable tasks.

## Root cause
**The absence of an intelligent centralized information-management system for academic announcements.** The root cause is a process and information-design gap, not a lack of student effort.

## Target audience
- **Primary:** College students who need one personal view of notices, actions and deadlines.
- **Secondary:** Faculty members who want to share a notice in a structured, reviewable format.
- The MVP is account-based; it does not connect to college systems or ingest group/email content automatically.

## Proposed solution
CampusPulse AI accepts manually supplied notice text or a PDF, extracts text, and asks Gemini to draft a summary, category, priority, audience, action and distinct deadline/event dates. Users inspect and edit every draft before saving. MongoDB stores each user's notices and deadline reminders. A contextual assistant answers from only that user's saved notices and says when the information is unavailable.

## Expected community impact
A searchable personal feed can reduce the effort required to revisit announcements, make dates easier to see and improve a student's ability to plan. These are intended outcomes, not measured results. A pilot with consenting students and verified notices is needed to evaluate impact.

## Success metrics for a pilot
- Notice capture-to-save completion rate.
- Median time from upload to reviewed/saved notice.
- Percentage of extracted dates confirmed or corrected by users.
- Reminder completion and overdue rates.
- Student-reported confidence finding a deadline (pre/post survey).
- AI answer grounding issues reported per session.
- These metrics require a defined pilot, consent and baseline; the MVP does not currently collect analytics for them.

## MVP scope
Authentication for student/faculty roles; manual text and PDF input; real Gemini analysis; editable AI draft; MongoDB-backed notice feed, search/filter, dashboard and deadline reminders; per-user contextual chat; clearly labeled sample records.

## Limitations and assumptions
- Users can access and manually provide the source notice. There is no WhatsApp, Gmail, LMS or notice-board integration.
- Text-based PDFs are supported; scanned/image PDFs need OCR and are not guaranteed to extract.
- AI can misread dates, audiences or intent. Verify against the original before relying on it.
- Gemini and MongoDB credentials/network access are required for live AI and persistent workflows.
- Sample notices are fictional demonstration examples, not verified information from a real institution.
- No statistics are claimed as verified evidence; the problem framing is a hypothesis to validate with students and institutions.
