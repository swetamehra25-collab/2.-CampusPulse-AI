import { z } from 'zod';

const nullableDate = z.union([z.string().datetime({ offset: true }), z.null(), z.literal('')]).optional().transform(value => value ? new Date(value) : null);
export const noticeInput = z.object({
  title: z.string().trim().min(2).max(180), originalText: z.string().trim().min(12).max(30000),
  summary: z.string().trim().min(3).max(1800),
  category: z.enum(['Assignment', 'Examination', 'Event', 'Scholarship', 'Internship', 'Placement', 'General Announcement', 'Other']),
  priority: z.enum(['High', 'Medium', 'Low']), deadline: nullableDate, eventDate: nullableDate,
  targetAudience: z.string().trim().max(300).default('All students'),
  actionRequired: z.string().trim().max(600).default('No specific action stated'),
  importantPoints: z.array(z.string().trim().min(1).max(300)).max(12).default([])
}).transform(data => ({ ...data, isDeadlinePresent: Boolean(data.deadline) }));
export function parseNotice(input) {
  const result = noticeInput.safeParse(input);
  if (!result.success) {
    const error = new Error(result.error.issues.map(issue => issue.message).join(' '));
    error.status = 400;
    throw error;
  }
  return result.data;
}
