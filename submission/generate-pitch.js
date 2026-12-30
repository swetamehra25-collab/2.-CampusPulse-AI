import pptxgen from 'pptxgenjs';
import path from 'node:path';

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'CampusPulse AI';
pptx.subject = 'Three-minute hackathon pitch';
pptx.title = 'CampusPulse AI — Never Miss What Matters';
pptx.company = 'CampusPulse AI';
pptx.lang = 'en-US';
pptx.theme = { headFontFace: 'Aptos Display', bodyFontFace: 'Aptos', lang: 'en-US' };
pptx.defineSlideMaster({ title: 'LIGHT', background: { color: 'F7F8FC' }, objects: [
  { line: { x: 0.55, y: 0.58, w: 12.22, h: 0, line: { color: 'E6E9F1', width: 1 } } },
  { text: { text: 'CAMPUSPULSE AI  ·  NEVER MISS WHAT MATTERS', options: { x: 0.58, y: 7.12, w: 7, h: 0.18, fontFace: 'Aptos', fontSize: 8, bold: true, charSpacing: 1.1, color: '9299AE', margin: 0 } } },
  { text: { text: 'HACKATHON  /  2026', options: { x: 10.4, y: 7.12, w: 2.4, h: 0.18, align: 'right', fontFace: 'Aptos', fontSize: 8, charSpacing: 1, color: '9299AE', margin: 0 } } }
], slideNumber: { x: 12.55, y: 7.1, color: '9299AE', fontFace: 'Aptos', fontSize: 8 } });
const C = { navy: '172448', ink: '202A49', muted: '77819A', purple: '5A55DF', lilac: 'EFEEFF', green: '52A985', line: 'E8EBF3', white: 'FFFFFF', coral: 'C96E62', gold: 'C28D43' };
function text(slide, value, x, y, w, h, opts = {}) {
  slide.addText(value, { x, y, w, h, fontFace: opts.fontFace || 'Aptos', fontSize: opts.fontSize || 16, color: opts.color || C.ink, bold: opts.bold || false, margin: 0, breakLine: false, valign: opts.valign || 'mid', fit: 'shrink', ...opts });
}
function box(slide, x, y, w, h, fill = C.white, radius = 0.14, line = 'E9ECF3') {
  slide.addShape(pptx.ShapeType.roundRect, { x, y, w, h, rectRadius: radius, radius, fill: { color: fill }, line: { color: line, width: 0.8 } });
}
function heading(slide, kicker, title, subtitle) {
  text(slide, kicker.toUpperCase(), 0.68, 0.82, 11.9, 0.24, { fontSize: 9, bold: true, charSpacing: 1.8, color: C.purple });
  text(slide, title, 0.68, 1.18, 12, 0.58, { fontFace: 'Aptos Display', fontSize: 29, bold: true, charSpacing: -0.5 });
  if (subtitle) text(slide, subtitle, 0.7, 1.87, 11.9, 0.42, { fontSize: 13, color: C.muted, valign: 'top' });
}
function bullet(slide, x, y, label, detail, color = C.purple, width = 3.2) {
  slide.addShape(pptx.ShapeType.ellipse, { x, y: y + 0.08, w: 0.11, h: 0.11, fill: { color }, line: { color, transparency: 100 } });
  text(slide, label, x + 0.23, y, width, 0.25, { fontSize: 13, bold: true });
  if (detail) text(slide, detail, x + 0.23, y + 0.32, width, 0.5, { fontSize: 10, color: C.muted, valign: 'top', breakLine: false, lineSpacingMultiple: 1.1 });
}

// 1 — Introduction
{
  const s = pptx.addSlide(); s.background = { color: C.navy };
  s.addShape(pptx.ShapeType.ellipse, { x: 8.7, y: -1.6, w: 6.7, h: 6.7, fill: { color: '343B80', transparency: 22 }, line: { color: '343B80', transparency: 100 } });
  s.addShape(pptx.ShapeType.ellipse, { x: 9.7, y: 1.2, w: 3.9, h: 3.9, fill: { color: '5A55DF', transparency: 15 }, line: { color: '5A55DF', transparency: 100 } });
  s.addShape(pptx.ShapeType.roundRect, { x: 0.78, y: 0.72, w: 0.5, h: 0.5, rectRadius: 0.11, fill: { color: '625DED' }, line: { color: '625DED' } });
  text(s, '✦', 0.78, 0.72, 0.5, 0.48, { fontSize: 20, color: C.white, align: 'center' });
  text(s, 'CAMPUSPULSE AI', 1.42, 0.79, 3.2, 0.18, { fontSize: 10, bold: true, charSpacing: 2.2, color: 'C9CBF2' });
  text(s, 'Never miss\nwhat matters.', 0.8, 1.72, 7.0, 1.75, { fontFace: 'Aptos Display', fontSize: 43, bold: true, color: C.white, breakLine: false, valign: 'mid', lineSpacingMultiple: 0.9 });
  text(s, 'Turn campus announcements into clear, reviewed next steps.', 0.84, 3.75, 6.3, 0.56, { fontSize: 17, color: 'D0D4E7' });
  s.addShape(pptx.ShapeType.roundRect, { x: 0.84, y: 4.65, w: 3.12, h: 0.55, rectRadius: 0.1, fill: { color: 'FFFFFF', transparency: 5 }, line: { color: 'FFFFFF', transparency: 82 } });
  text(s, 'AI-POWERED  ·  STUDENT-FIRST  ·  HUMAN-REVIEWED', 1.02, 4.82, 2.78, 0.15, { fontSize: 8, bold: true, charSpacing: 0.9, color: C.white, align: 'center' });
  text(s, 'FULL-STACK INNOVATION HACKATHON  /  2026', 0.85, 6.83, 7.2, 0.18, { fontSize: 8, charSpacing: 1.3, color: 'A5ABC4' });
  box(s, 8.0, 2.17, 4.3, 2.74, 'FFFFFF', 0.2, 'FFFFFF');
  text(s, 'MONDAY · JANUARY 12', 8.38, 2.52, 2.6, 0.18, { fontSize: 8, bold: true, charSpacing: 1.4, color: '9299AE' });
  text(s, 'Good morning, Aanya ✦', 8.38, 2.86, 3.5, 0.32, { fontFace: 'Aptos Display', fontSize: 18, bold: true });
  text(s, 'Your next steps, all in one place.', 8.38, 3.27, 3.5, 0.2, { fontSize: 10, color: C.muted });
  box(s, 8.38, 3.75, 3.5, 0.74, 'F6F6FC', 0.1, 'F6F6FC');
  text(s, '◷   SUBMIT DBMS ASSIGNMENT', 8.58, 3.91, 3.0, 0.16, { fontSize: 9, bold: true });
  text(s, 'DEMO NOTICE  ·  DUE JAN 15', 8.58, 4.17, 3.0, 0.15, { fontSize: 8, color: C.purple, bold: true, charSpacing: 0.5 });
}
// 2 — Problem
{
  const s = pptx.addSlide('LIGHT'); heading(s, 'The challenge', 'Campus information is everywhere.', 'But students still have to connect the dots themselves.');
  const labels = [['PDFs', 'Assignments & circulars'], ['GROUPS', 'Fast-moving updates'], ['EMAIL', 'Opportunities & notices'], ['BOARDS', 'On-campus announcements']];
  labels.forEach((item, i) => { const x = 0.72 + i * 3.13; box(s, x, 2.62, 2.82, 1.02); text(s, item[0], x + 0.18, 2.82, 2.4, 0.21, { fontSize: 10, bold: true, charSpacing: 1, color: C.purple }); text(s, item[1], x + 0.18, 3.16, 2.45, 0.2, { fontSize: 11, color: C.muted }); });
  s.addShape(pptx.ShapeType.line, { x: 1.0, y: 4.23, w: 10.8, h: 0, line: { color: 'D9DCEF', width: 1.4, beginArrowType: 'none', endArrowType: 'triangle' } });
  box(s, 2.06, 4.63, 9.18, 1.28, 'F0EFFF', 0.16, 'E5E3FF');
  text(s, 'THE STUDENT BECOMES THE SEARCH ENGINE', 2.35, 4.88, 8.5, 0.21, { fontSize: 11, bold: true, charSpacing: 1.05, color: C.purple, align: 'center' });
  text(s, 'Find it  →  Understand it  →  Remember what to do', 2.35, 5.29, 8.5, 0.26, { fontFace: 'Aptos Display', fontSize: 17, bold: true, align: 'center' });
  text(s, 'Problem framing to validate with students; no missed-deadline rate is claimed as verified evidence.', 1.6, 6.32, 10.2, 0.24, { fontSize: 9, color: C.muted, italic: true, align: 'center' });
}
// 3 — 5 Whys
{
  const s = pptx.addSlide('LIGHT'); heading(s, 'Root cause analysis', 'Five Whys lead to a system gap.', 'The burden is on the information flow—not on students to try harder.');
  const why = [
    ['1', 'Updates are missed', 'Important notices arrive across disconnected channels.'],
    ['2', 'Tracking is manual', 'Students must keep checking each source.'],
    ['3', 'Urgency gets buried', 'Scattered details are hard to compare and prioritize.'],
    ['4', 'Nothing structures them', 'No shared system extracts dates, audience and actions.'],
    ['5', 'Information stops short', 'Announcements never become searchable next steps.']
  ];
  why.forEach((row, i) => { const y = 2.46 + i * 0.69; s.addShape(pptx.ShapeType.ellipse, { x: 0.88, y: y + 0.03, w: 0.34, h: 0.34, fill: { color: i === 4 ? C.purple : 'EDEBFF' }, line: { color: i === 4 ? C.purple : 'EDEBFF' } }); text(s, row[0], 0.88, y + 0.08, 0.34, 0.16, { fontSize: 10, bold: true, align: 'center', color: i === 4 ? C.white : C.purple }); text(s, `WHY ${i + 1}`, 1.43, y + 0.02, 0.8, 0.17, { fontSize: 8, bold: true, charSpacing: 1, color: C.purple }); text(s, row[1], 2.35, y - 0.01, 2.7, 0.23, { fontSize: 12, bold: true }); text(s, row[2], 5.0, y, 6.9, 0.25, { fontSize: 10, color: C.muted }); if (i < 4) s.addShape(pptx.ShapeType.line, { x: 1.05, y: y + 0.4, w: 0, h: 0.25, line: { color: 'D7D8EC', width: 1, dash: 'dash' } }); });
  box(s, 0.88, 6.12, 11.6, 0.56, C.navy, 0.1, C.navy);
  text(s, 'ROOT CAUSE', 1.12, 6.31, 1.3, 0.14, { fontSize: 8, bold: true, charSpacing: 1.2, color: 'B8B8EE' });
  text(s, 'No intelligent centralized information-management system.', 2.75, 6.25, 9.2, 0.25, { fontSize: 13, bold: true, color: C.white });
}
// 4 — Solution
{
  const s = pptx.addSlide('LIGHT'); heading(s, 'The solution', 'AI drafts the details. Students decide.', 'A short, reviewable path from source announcement to useful action.');
  const steps = [
    ['01', 'Bring it in', 'Upload a PDF or paste notice text.', 'SOURCE'],
    ['02', 'Make sense of it', 'Gemini drafts dates, category, priority and action.', 'AI DRAFT'],
    ['03', 'Review & save', 'Edit details; create a reminder for a real deadline.', 'YOUR CALL']
  ];
  steps.forEach((row, i) => { const x = 0.8 + i * 4.15; box(s, x, 2.85, 3.72, 2.05, i === 1 ? 'F2F1FF' : C.white, 0.15, i === 1 ? 'E4E2FF' : C.line); text(s, row[0], x + 0.22, 3.08, 0.45, 0.3, { fontFace: 'Aptos Display', fontSize: 21, bold: true, color: C.purple }); text(s, row[2], x + 0.22, 3.72, 3.15, 0.56, { fontSize: 11, color: C.muted, valign: 'top' }); text(s, row[1], x + 0.22, 4.42, 2.9, 0.22, { fontSize: 13, bold: true }); text(s, row[3], x + 2.56, 3.14, 0.88, 0.17, { fontSize: 8, bold: true, align: 'right', charSpacing: 0.7, color: C.purple }); if (i < 2) text(s, '→', x + 3.82, 3.66, 0.32, 0.32, { fontSize: 20, bold: true, color: '9A96E8', align: 'center' }); });
  text(s, 'Missing dates stay null · event and submission dates stay distinct · every AI draft is verified by the user.', 1.0, 5.72, 11.2, 0.3, { fontSize: 11, color: C.muted, align: 'center' });
  text(s, 'No automatic WhatsApp, Gmail or college-system integration in this MVP.', 1, 6.18, 11.2, 0.23, { fontSize: 9, italic: true, color: C.muted, align: 'center' });
}
// 5 — Architecture
{
  const s = pptx.addSlide('LIGHT'); heading(s, 'How it works', 'A practical stack, with private context.', 'The Gemini key stays on the server; every data lookup belongs to one signed-in user.');
  const stack = [['STUDENT', 'Browser'], ['REACT + VITE', 'Responsive app'], ['EXPRESS + JWT', 'Validated REST API'], ['MONGODB', 'User-scoped data']];
  stack.forEach((row, i) => { const y = 2.45 + i * 0.84; box(s, 0.95, y, 5.35, 0.62, i === 2 ? 'F0EFFF' : C.white, 0.1, i === 2 ? 'DFDDFF' : C.line); text(s, row[0], 1.2, y + 0.12, 2.1, 0.17, { fontSize: 9, bold: true, charSpacing: 0.8, color: C.purple }); text(s, row[1], 3.55, y + 0.12, 2.4, 0.18, { fontSize: 10, color: C.muted }); if (i < 3) text(s, '↓', 3.48, y + 0.57, 0.25, 0.24, { fontSize: 15, bold: true, color: '9691E7', align: 'center' }); });
  box(s, 7.05, 2.65, 5.12, 1.28, 'F0F7FF', 0.14, 'E4EDF8');
  text(s, 'GEMINI · SERVER-SIDE', 7.35, 2.9, 4.4, 0.2, { fontSize: 10, bold: true, charSpacing: 0.8, color: '5277B8' });
  text(s, 'Structured extraction + notice-grounded answers', 7.35, 3.29, 4.35, 0.34, { fontSize: 12, color: C.ink });
  box(s, 7.05, 4.18, 5.12, 1.28, 'F3F8F5', 0.14, 'E4EFE9');
  text(s, 'PDF TEXT · IN MEMORY', 7.35, 4.42, 4.4, 0.2, { fontSize: 10, bold: true, charSpacing: 0.8, color: '4E9276' });
  text(s, 'Validate · extract · review · save · remind', 7.35, 4.81, 4.35, 0.34, { fontSize: 12, color: C.ink });
  text(s, 'React / Vite  ·  Express  ·  Mongoose  ·  MongoDB Atlas  ·  Gemini', 1.0, 6.25, 11.1, 0.22, { fontSize: 10, color: C.muted, align: 'center' });
}
// 6 — Demo & impact
{
  const s = pptx.addSlide('LIGHT'); heading(s, 'Live walkthrough', 'A notice becomes a next step.', 'Demo records are fictional and clearly marked; AI analysis uses the configured Gemini API.');
  const flow = [['SIGN IN', 'Personal workspace'], ['LOAD DEMO', 'Clearly labeled sample set'], ['REVIEW', 'Inspect a deadline & source'], ['ASK PULSE', 'Question, grounded in your notices']];
  flow.forEach((row, i) => { const x = 0.72 + i * 3.15; box(s, x, 2.7, 2.78, 1.25, C.white, 0.14, C.line); s.addShape(pptx.ShapeType.ellipse, { x: x + 0.18, y: 2.91, w: 0.27, h: 0.27, fill: { color: 'EFEEFF' }, line: { color: 'EFEEFF' } }); text(s, String(i + 1), x + 0.18, 2.96, 0.27, 0.14, { fontSize: 9, bold: true, color: C.purple, align: 'center' }); text(s, row[0], x + 0.59, 2.92, 1.95, 0.17, { fontSize: 9, bold: true, charSpacing: 0.5, color: C.purple }); text(s, row[1], x + 0.2, 3.42, 2.34, 0.28, { fontSize: 10, color: C.muted, valign: 'top' }); if (i < 3) text(s, '→', x + 2.82, 3.17, 0.27, 0.25, { fontSize: 16, color: '9A96E8', align: 'center' }); });
  text(s, 'PILOT METRICS TO VALIDATE', 0.92, 4.65, 5.4, 0.2, { fontSize: 9, bold: true, charSpacing: 1.2, color: C.purple });
  bullet(s, 1.0, 5.12, 'Date corrections', 'How often users adjust AI-extracted dates.', C.purple, 3.25);
  bullet(s, 4.75, 5.12, 'Reminder completion', 'Follow-through on captured deadlines.', C.green, 3.25);
  bullet(s, 8.48, 5.12, 'Student confidence', 'Pre/post pilot survey—no results claimed yet.', C.gold, 3.55);
  text(s, 'Intended impact only; pilot outcomes have not yet been measured.', 1.0, 6.4, 11.2, 0.2, { fontSize: 9, italic: true, color: C.muted, align: 'center' });
}
// 7 — Future and close
{
  const s = pptx.addSlide(); s.background = { color: C.navy };
  s.addShape(pptx.ShapeType.ellipse, { x: 9.7, y: -1.6, w: 5.5, h: 5.5, fill: { color: '393D85', transparency: 20 }, line: { color: '393D85', transparency: 100 } });
  text(s, 'WHAT’S NEXT', 0.86, 0.88, 3.8, 0.22, { fontSize: 9, bold: true, charSpacing: 1.8, color: 'BFC0F1' });
  text(s, 'Grow with care.', 0.86, 1.35, 7, 0.68, { fontFace: 'Aptos Display', fontSize: 34, bold: true, color: C.white });
  text(s, 'Validate with students first. Then build the integrations and access that earn their trust.', 0.89, 2.15, 7.0, 0.56, { fontSize: 14, color: 'CFD3E5', valign: 'top' });
  const future = [['OCR', 'Support scanned notices'], ['OPT-IN', 'Authorized campus publishing'], ['ACCESS', 'Multilingual, accessible design']];
  future.forEach((row, i) => { const y = 3.15 + i * 0.67; s.addShape(pptx.ShapeType.ellipse, { x: 0.92, y: y + 0.01, w: 0.1, h: 0.1, fill: { color: '8883FF' }, line: { color: '8883FF' } }); text(s, row[0], 1.2, y - 0.04, 1.05, 0.2, { fontSize: 9, bold: true, charSpacing: 0.7, color: 'BFC0F1' }); text(s, row[1], 2.35, y - 0.04, 4.7, 0.22, { fontSize: 12, color: C.white }); });
  s.addShape(pptx.ShapeType.line, { x: 0.88, y: 5.45, w: 11.4, h: 0, line: { color: '555B87', width: 1 } });
  text(s, 'CampusPulse AI', 0.9, 5.79, 5, 0.38, { fontFace: 'Aptos Display', fontSize: 22, bold: true, color: C.white });
  text(s, 'Never miss what matters.', 0.9, 6.27, 5, 0.26, { fontSize: 13, color: 'C4C8DC' });
  text(s, 'AI drafts. People verify. Campus moves forward.', 7.0, 6.02, 5.2, 0.26, { fontSize: 12, bold: true, color: 'D1D1F2', align: 'right' });
}

await pptx.writeFile({ fileName: path.resolve('submission/CampusPulse-AI-Pitch.pptx') });
console.log('Created submission/CampusPulse-AI-Pitch.pptx');
