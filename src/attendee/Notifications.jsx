import React, { useState } from "react";
import { 
  Bell, 
  Calendar, 
  BookOpenCheck, 
  FileCheck, 
  CreditCard, 
  Megaphone, 
  CheckCheck, 
  Trash2 
} from "lucide-react";
import "./Notifications.css";

export default function Notifications() {
  const [activeFilter, setActiveFilter] = useState("all");

  // Mock Notifications Data matching the requirements
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "reminder",
      category: "Event Reminders",
      title: "Keynote Session Starting Soon",
      description: "Your bookmarked session 'AI & Cloud Infrastructure Scaling' starts in 30 minutes at Hall A.",
      time: "10 mins ago",
      read: false,
      icon: Calendar
    },
    {
      id: 2,
      type: "session",
      category: "Session Updates",
      title: "Room Change Notice",
      description: "The workshop on 'DevOps Pipeline Optimization' has been moved from Hall B to Hall C.",
      time: "1 hour ago",
      read: false,
      icon: BookOpenCheck
    },
    {
      id: 3,
      type: "registration",
      category: "Registration Updates",
      title: "VIP Attendee Badge Verified",
      description: "Your registration documents and badge credentials have been successfully validated.",
      time: "3 hours ago",
      read: true,
      icon: FileCheck
    },
    {
      id: 4,
      type: "payment",
      category: "Payment Updates",
      title: "Invoice Generated Successfully",
      description: "Your payment receipt for the Annual Tech Expo 2026 pass (PKR 320,000 equivalent) is now available.",
      time: "Yesterday",
      read: true,
      icon: CreditCard
    },
    {
      id: 5,
      type: "announcement",
      category: "Announcements",
      title: "Networking Dinner & Gala",
      description: "Join all elite speakers and exhibitors at the grand networking dinner tonight at 8:00 PM in the Central Lounge.",
      time: "2 days ago",
      read: true,
      icon: Megaphone
    }
  ]);

  // Filter logic
  const filteredNotifications = notifications.filter((item) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "reminder" && item.type === "reminder") return true;
    if (activeFilter === "session" && item.type === "session") return true;
    if (activeFilter === "registration" && item.type === "registration") return true;
    if (activeFilter === "payment" && item.type === "payment") return true;
    if (activeFilter === "announcement" && item.type === "announcement") return true;
    return false;
  });

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="notifications-container">
      {/* Header Section */}
      <div className="notifications-header">
        <div>
          <h2>Alerts & Notifications</h2>
          <p>Stay updated with instant reminders, schedule updates, and organizer announcements.</p>
        </div>

        <div className="header-actions">
          <button className="mark-read-btn" onClick={markAllAsRead}>
            <CheckCheck className="w-4 h-4 mr-1.5" /> Mark All as Read
          </button>
          <button className="clear-all-btn" onClick={clearAll} title="Clear Notifications">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="notification-filters-scroll">
        <button 
          className={`notif-filter-btn ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All Notifications
        </button>
        <button 
          className={`notif-filter-btn ${activeFilter === "reminder" ? "active" : ""}`}
          onClick={() => setActiveFilter("reminder")}
        >
          Event Reminders
        </button>
        <button 
          className={`notif-filter-btn ${activeFilter === "session" ? "active" : ""}`}
          onClick={() => setActiveFilter("session")}
        >
          Session Updates
        </button>
        <button 
          className={`notif-filter-btn ${activeFilter === "registration" ? "active" : ""}`}
          onClick={() => setActiveFilter("registration")}
        >
          Registration Updates
        </button>
        <button 
          className={`notif-filter-btn ${activeFilter === "payment" ? "active" : ""}`}
          onClick={() => setActiveFilter("payment")}
        >
          Payment Updates
        </button>
        <button 
          className={`notif-filter-btn ${activeFilter === "announcement" ? "active" : ""}`}
          onClick={() => setActiveFilter("announcement")}
        >
          Announcements
        </button>
      </div>

      {/* Notifications List */}
      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="no-notifications-box">
            <Bell className="w-12 h-12 text-cyan-400 mb-3" />
            <h3>No Notifications Found</h3>
            <p>You're all caught up! There are no alerts in this category right now.</p>
          </div>
        ) : (
          filteredNotifications.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.id} className={`notification-card ${!item.read ? "unread" : ""}`}>
                <div className="notif-icon-box">
                  <IconComponent className="w-5 h-5 text-cyan-400" />
                </div>

                <div className="notif-content">
                  <div className="notif-card-top">
                    <span className="notif-category-tag">{item.category}</span>
                    <span className="notif-time">{item.time}</span>
                  </div>
                  <h4 className="notif-title">{item.title}</h4>
                  <p className="notif-desc">{item.description}</p>
                </div>

                {!item.read && <div className="unread-dot" />}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}