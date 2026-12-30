import { ArrowUpRight, CalendarDays, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PriorityBadge({ priority = 'Medium' }) { return <span className={`priority priority-${priority.toLowerCase()}`}><i/>{priority}</span>; }
export function NoticeCard({ notice, compact = false }) {
  const date = notice.deadline || notice.eventDate;
  return <Link className={`notice-card ${compact ? 'compact' : ''}`} to={`/app/notices/${notice._id}`}>
    <div className="notice-card-top"><span className={`category-icon category-${(notice.category || 'other').toLowerCase().replaceAll(' ', '-')}`}>{(notice.category || 'N').slice(0, 1)}</span><PriorityBadge priority={notice.priority}/></div>
    <span className="notice-category">{notice.category}</span><h3>{notice.title}</h3><p>{notice.summary}</p>
    <div className="notice-card-footer"><span>{date ? <><CalendarDays size={14}/>{new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</> : <><Clock3 size={14}/>No deadline</>}</span><ArrowUpRight size={16}/></div>
  </Link>;
}
