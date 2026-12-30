import { NavLink, useNavigate } from 'react-router-dom';
import { Activity, BellRing, Bot, FileText, LayoutDashboard, LogOut, Plus, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/app/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/app/notices', label: 'All notices', icon: FileText },
  { to: '/app/reminders', label: 'Reminders', icon: BellRing },
  { to: '/app/assistant', label: 'AI assistant', icon: Bot },
  { to: '/app/profile', label: 'My profile', icon: UserRound }
];
export default function Sidebar({ mobileOpen, close }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <><div className={`sidebar-scrim ${mobileOpen ? 'visible' : ''}`} onClick={close} /><aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
    <NavLink to="/app/dashboard" className="brand" onClick={close}><span className="brand-mark"><Activity size={21}/></span><span>Campus<span className="brand-accent">Pulse</span><small>AI CAMPUS COMPANION</small></span></NavLink>
    <div className="workspace-label">WORKSPACE</div><nav className="side-nav">{links.map(({ to, label, icon: Icon }) => <NavLink key={to} to={to} onClick={close} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Icon size={18}/><span>{label}</span>{label === 'AI assistant' && <span className="new-pill">AI</span>}</NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="sidebar-cta"><div className="cta-orb"><Plus size={16}/></div><strong>Stay one step ahead</strong><p>Turn announcements into clear next steps.</p><button className="btn btn-light btn-small" onClick={() => { navigate('/app/upload'); close?.(); }}>Add a notice <span>→</span></button></div><button className="user-mini" onClick={() => { logout(); navigate('/'); }}><span className="avatar">{user?.name?.slice(0, 1)?.toUpperCase() || 'U'}</span><span className="user-meta"><b>{user?.name || 'Student'}</b><small>{user?.role || 'student'} account</small></span><LogOut size={16} className="logout-icon"/></button></div>
  </aside></>;
}
