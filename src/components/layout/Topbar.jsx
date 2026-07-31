import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch,
  FiBell,
  FiMessageSquare,
  FiMenu,
  FiChevronDown,
  FiUser,
  FiSettings,
  FiLogOut,
  FiSun,
} from 'react-icons/fi';
import { useClock } from '@/hooks/useClock';
import './Topbar.css';

function Dropdown({ open, onClose, children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div ref={ref} className={`topbar-dropdown ${className}`}>
      {children}
    </div>
  );
}

export function Topbar({ onMenuClick }) {
  const now = useClock();
  const [notifOpen, setNotifOpen] = useState(false);
  const [msgOpen, setMsgOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState('');

  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  const date = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const notifications = [
    { id: 1, text: 'New exhibitor application from TechCorp', time: '2m ago', tone: 'info' },
    { id: 2, text: 'Event "AI Summit 2026" published', time: '1h ago', tone: 'success' },
    { id: 3, text: 'Payment of $2,400 received', time: '3h ago', tone: 'success' },
    { id: 4, text: 'Booth B-204 requires maintenance', time: '5h ago', tone: 'warning' },
  ];

  return (
    <header className="topbar-header-container">
      <div className="topbar-inner">
        <button onClick={onMenuClick} className="topbar-menu-btn">
          <FiMenu size={20} />
        </button>

        {/* Search */}
        <div className="topbar-search-wrapper">
          <FiSearch size={16} className="topbar-search-icon" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events, exhibitors, attendees..."
            className="topbar-search-input"
          />
        </div>

        <div className="topbar-spacer" />

        {/* Clock */}
        <div className="topbar-clock-wrapper">
          <span className="topbar-clock-time">{time}</span>
          <span className="topbar-clock-date">{date}</span>
        </div>

        {/* Dark mode placeholder */}
        <button className="topbar-theme-btn">
          <FiSun size={18} />
        </button>

        {/* Messages */}
        <div className="topbar-dropdown-container">
          <button
            onClick={() => { setMsgOpen(!msgOpen); setNotifOpen(false); setProfileOpen(false); }}
            className="topbar-icon-btn"
          >
            <FiMessageSquare size={18} />
            <span className="topbar-badge-cyan" />
          </button>
          <Dropdown open={msgOpen} onClose={() => setMsgOpen(false)}>
            <div className="topbar-dropdown-header">
              <p className="topbar-dropdown-title">Messages</p>
            </div>
            <div className="topbar-scroll-area custom-scroll">
              {[
                { n: 'Sarah Chen', m: 'Can we reschedule the booth?', t: '5m' },
                { n: 'James Wilson', m: 'Speaker contract attached', t: '1h' },
                { n: 'Priya Patel', m: 'Payment confirmation needed', t: '3h' },
              ].map((msg, i) => (
                <div key={i} className="topbar-dropdown-item">
                  <div className="topbar-item-row">
                    <span className="topbar-item-name">{msg.n}</span>
                    <span className="topbar-item-time">{msg.t}</span>
                  </div>
                  <p className="topbar-item-msg">{msg.m}</p>
                </div>
              ))}
            </div>
          </Dropdown>
        </div>

        {/* Notifications */}
        <div className="topbar-dropdown-container">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setMsgOpen(false); setProfileOpen(false); }}
            className="topbar-icon-btn"
          >
            <FiBell size={18} />
            <span className="topbar-badge-red">4</span>
          </button>
          <Dropdown open={notifOpen} onClose={() => setNotifOpen(false)}>
            <div className="topbar-dropdown-header flex-between">
              <p className="topbar-dropdown-title">Notifications</p>
              <button className="topbar-mark-read">Mark all read</button>
            </div>
            <div className="topbar-scroll-area-lg custom-scroll">
              {notifications.map((n) => (
                <div key={n.id} className="topbar-dropdown-item">
                  <div className="topbar-notif-row">
                    <span className={`topbar-notif-dot ${n.tone}`} />
                    <div className="topbar-notif-content">
                      <p className="topbar-notif-text">{n.text}</p>
                      <p className="topbar-notif-time">{n.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/admin/activity" className="topbar-view-all">
              View all activity
            </Link>
          </Dropdown>
        </div>

        {/* Profile */}
        <div className="topbar-dropdown-container">
          <button
            onClick={() => { setProfileOpen(!profileOpen); setMsgOpen(false); setNotifOpen(false); }}
            className="topbar-profile-btn"
          >
            <div className="topbar-avatar">AD</div>
            <div className="topbar-profile-info">
              <p className="topbar-profile-name">Admin User</p>
              <p className="topbar-profile-role">Super Admin</p>
            </div>
            <FiChevronDown size={14} className={`topbar-chevron ${profileOpen ? 'rotate' : ''}`} />
          </button>
          <Dropdown open={profileOpen} onClose={() => setProfileOpen(false)}>
            <div className="topbar-dropdown-header profile-bg">
              <p className="topbar-dropdown-title">Admin User</p>
              <p className="topbar-profile-email">admin@eventsphere.io</p>
            </div>
            <div className="topbar-menu-list">
              {[
                { icon: FiUser, label: 'My Profile', to: '/admin/users' },
                { icon: FiSettings, label: 'Settings', to: '/admin/settings' },
              ].map((item) => (
                <Link key={item.label} to={item.to} className="topbar-menu-link">
                  <item.icon size={15} className="topbar-menu-icon" />
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="topbar-logout-wrapper">
              <button className="topbar-logout-btn">
                <FiLogOut size={15} />
                Logout
              </button>
            </div>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}