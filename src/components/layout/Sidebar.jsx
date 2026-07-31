import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiGrid,
  FiCalendar,
  FiUsers,
  FiHome,
  FiClock,
  FiMic,
  FiBarChart2,
  FiFileText,
  FiSettings,
  FiActivity,
  FiChevronDown,
  FiChevronsLeft,
  FiLayers,
  FiAward,
} from 'react-icons/fi';
import './Sidebar.css';

const menu = [
  { to: '/admin', label: 'Dashboard', icon: FiGrid },
  {
    label: 'Event Management',
    icon: FiCalendar,
    children: [
      { to: '/admin/events', label: 'All Events' },
      { to: '/admin/create-event', label: 'Create Event' },
    ],
  },
  { to: '/admin/exhibitors', label: 'Exhibitors', icon: FiUsers },
  { to: '/admin/booths', label: 'Booths', icon: FiHome },
  { to: '/admin/attendees', label: 'Attendees', icon: FiUsers },
  { to: '/admin/sessions', label: 'Sessions', icon: FiClock },
  { to: '/admin/speakers', label: 'Speakers', icon: FiMic },
  { to: '/admin/reports', label: 'Reports', icon: FiFileText },
  { to: '/admin/analytics', label: 'Analytics', icon: FiBarChart2 },
  {
    label: 'CMS',
    icon: FiLayers,
    children: [
      { to: '/admin/cms/homepage', label: 'Homepage' },
      { to: '/admin/cms/blog', label: 'Blog' },
      { to: '/admin/cms/faq', label: 'FAQ' },
      { to: '/admin/cms/gallery', label: 'Gallery' },
      { to: '/admin/cms/sponsors', label: 'Sponsors' },
    ],
  },
  { to: '/admin/users', label: 'User Management', icon: FiUsers },
  { to: '/admin/activity', label: 'Activity Logs', icon: FiActivity },
  { to: '/admin/settings', label: 'Settings', icon: FiSettings },
];

function NavItem({ item, collapsed, onNavigate }) {
  if (item.children) {
    return <NestedItem item={item} collapsed={collapsed} onNavigate={onNavigate} />;
  }
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.to === '/admin'}
      onClick={onNavigate}
      className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
    >
      {({ isActive }) => (
        <div className="sidebar-item-inner">
          {isActive && (
            <motion.span
              layoutId="active-pill"
              className="sidebar-active-pill"
            />
          )}
          <span className="sidebar-icon-wrapper">
            <Icon size={18} className={`sidebar-icon ${isActive ? 'active' : ''}`} />
          </span>
          {!collapsed && (
            <span className="sidebar-label">
              {item.label}
            </span>
          )}
          {collapsed && (
            <div className="sidebar-tooltip">
              {item.label}
            </div>
          )}
        </div>
      )}
    </NavLink>
  );
}

function NestedItem({ item, collapsed, onNavigate }) {
  const [open, setOpen] = useState(false);
  const Icon = item.icon;

  return (
    <div className="sidebar-nested-container">
      <button
        onClick={() => setOpen(!open)}
        className="sidebar-nav-item sidebar-button"
      >
        <div className="sidebar-item-inner">
          <span className="sidebar-icon-wrapper">
            <Icon size={18} className="sidebar-icon nested-parent-icon" />
          </span>
          {!collapsed && (
            <>
              <span className="sidebar-label flex-1 text-left">
                {item.label}
              </span>
              <FiChevronDown
                size={14}
                className={`sidebar-chevron ${open ? 'open' : ''}`}
              />
            </>
          )}
          {collapsed && (
            <div className="sidebar-tooltip">
              {item.label}
            </div>
          )}
        </div>
      </button>

      <AnimatePresence>
        {open && !collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="sidebar-submenu"
          >
            {item.children.map((child) => (
              <NavLink
                key={child.to}
                to={child.to}
                onClick={onNavigate}
                className={({ isActive }) => `sidebar-sub-item ${isActive ? 'active' : ''}`}
              >
                <span className="truncate">{child.label}</span>
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="sidebar-backdrop"
          />
        )}
      </AnimatePresence>

      <aside
        className={`sidebar-container ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
      >
        <div className="sidebar-header">
          <div className="sidebar-logo-icon">
            <FiAward size={20} color="#fff" />
          </div>
          {!collapsed && (
            <div className="sidebar-title-wrapper">
              <h1 className="sidebar-brand-title">
                EventSphere
              </h1>
              <div className="sidebar-status-row">
                <span className="sidebar-status-dot" />
                <p className="sidebar-status-text">Admin Panel</p>
              </div>
            </div>
          )}
        </div>

        <nav className="sidebar-nav-scroll">
          {menu.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              collapsed={collapsed}
              onNavigate={() => setMobileOpen(false)}
            />
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="sidebar-collapse-btn"
          >
            <FiChevronsLeft
              size={18}
              className={`sidebar-collapse-icon ${collapsed ? 'rotate' : ''}`}
            />
            {!collapsed && <span className="sidebar-collapse-text">Collapse Sidebar</span>}
          </button>
        </div>
      </aside>
    </>
  );
}