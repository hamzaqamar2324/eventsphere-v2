import React, { useState } from "react";
import { Calendar, Clock, MapPin, Bookmark, Bell, CheckCircle2, UserCheck, Video } from "lucide-react";
import "./Sessions.css";

export default function Sessions() {
  const [activeTab, setActiveTab] = useState("all");

  // Mock Sessions Data
  const [sessions, setSessions] = useState([
    {
      id: 1,
      title: "The Future of Artificial Intelligence in Enterprise",
      speaker: "Dr. Sarah Jenkins",
      role: "AI Lead, TechCorp Global",
      date: "August 16, 2026",
      time: "11:00 AM - 12:30 PM",
      location: "Main Auditorium Hall A",
      category: "Keynote",
      isBookmarked: false,
      isReminderSet: false,
      isRegistered: true,
    },
    {
      id: 2,
      title: "Mastering Full-Stack Architecture with React & Node",
      speaker: "Alex Rivera",
      role: "Principal Software Architect",
      date: "August 16, 2026",
      time: "02:00 PM - 03:30 PM",
      location: "Workshop Room 3B",
      category: "Workshop",
      isBookmarked: true,
      isReminderSet: false,
      isRegistered: false,
    },
    {
      id: 3,
      title: "Cloud Native Security & Modern DevOps Pipelines",
      speaker: "Michael Chen",
      role: "DevOps Engineer",
      date: "August 17, 2026",
      time: "10:00 AM - 11:15 AM",
      location: "Virtual Stream Room 1",
      category: "Virtual",
      isBookmarked: false,
      isReminderSet: true,
      isRegistered: false,
    },
  ]);

  // Toggle Bookmark
  const toggleBookmark = (id) => {
    setSessions(sessions.map(s => s.id === id ? { ...s, isBookmarked: !s.isBookmarked } : s));
  };

  // Toggle Reminder
  const toggleReminder = (id) => {
    setSessions(sessions.map(s => {
      if (s.id === id) {
        const updated = !s.isReminderSet;
        alert(updated ? "Reminder set successfully! ⏰" : "Reminder removed.");
        return { ...s, isReminderSet: updated };
      }
      return s;
    }));
  };

  // Register Session
  const toggleRegister = (id) => {
    setSessions(sessions.map(s => {
      if (s.id === id) {
        const updated = !s.isRegistered;
        alert(updated ? "Successfully registered for this session! 🎉" : "Registration cancelled.");
        return { ...s, isRegistered: updated };
      }
      return s;
    }));
  };

  // Filtered Sessions logic
  const filteredSessions = sessions.filter(session => {
    if (activeTab === "bookmarked") return session.isBookmarked;
    if (activeTab === "registered") return session.isRegistered;
    return true;
  });

  return (
    <div className="sessions-container">
      {/* Header Section */}
      <div className="sessions-header">
        <div>
          <h2>Sessions & Workshops</h2>
          <p>Explore cutting-edge tech talks, bookmark favorites, and manage your schedule.</p>
        </div>

        {/* Filter Tabs */}
        <div className="sessions-subtabs">
          <button 
            className={`subtab-btn ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All Sessions
          </button>
          <button 
            className={`subtab-btn ${activeTab === "registered" ? "active" : ""}`}
            onClick={() => setActiveTab("registered")}
          >
            Registered
          </button>
          <button 
            className={`subtab-btn ${activeTab === "bookmarked" ? "active" : ""}`}
            onClick={() => setActiveTab("bookmarked")}
          >
            Bookmarks
          </button>
        </div>
      </div>

      {/* Sessions Grid */}
      <div className="sessions-grid">
        {filteredSessions.length === 0 ? (
          <div className="no-sessions-box">
            <Calendar className="w-12 h-12 text-cyan-400 mb-3" />
            <h3>No Sessions Found</h3>
            <p>There are no sessions matching this filter right now.</p>
          </div>
        ) : (
          filteredSessions.map((session) => (
            <div key={session.id} className="session-card">
              <div className="session-card-top">
                <span className={`category-badge ${session.category.toLowerCase()}`}>
                  {session.category}
                </span>

                <div className="card-top-icons">
                  {/* Bookmark Button */}
                  <button 
                    className={`icon-action-btn ${session.isBookmarked ? "active-bookmark" : ""}`}
                    onClick={() => toggleBookmark(session.id)}
                    title={session.isBookmarked ? "Remove Bookmark" : "Bookmark Session"}
                  >
                    <Bookmark className="w-4 h-4" fill={session.isBookmarked ? "currentColor" : "none"} />
                  </button>

                  {/* Reminder Button */}
                  <button 
                    className={`icon-action-btn ${session.isReminderSet ? "active-reminder" : ""}`}
                    onClick={() => toggleReminder(session.id)}
                    title={session.isReminderSet ? "Reminder Active" : "Set Reminder"}
                  >
                    <Bell className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="session-title">{session.title}</h3>

              <div className="speaker-info">
                <div className="speaker-avatar">
                  <UserCheck className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h4 className="speaker-name">{session.speaker}</h4>
                  <p className="speaker-role">{session.role}</p>
                </div>
              </div>

              <div className="session-meta">
                <div className="meta-row">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span>{session.date}</span>
                </div>
                <div className="meta-row">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>{session.time}</span>
                </div>
                <div className="meta-row">
                  {session.location.includes("Virtual") ? (
                    <Video className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <MapPin className="w-4 h-4 text-cyan-400" />
                  )}
                  <span>{session.location}</span>
                </div>
              </div>

              <div className="session-card-actions">
                <button 
                  className={`register-action-btn ${session.isRegistered ? "registered" : ""}`}
                  onClick={() => toggleRegister(session.id)}
                >
                  {session.isRegistered ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-1.5" /> Registered
                    </>
                  ) : (
                    "Register Session →"
                  )}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}