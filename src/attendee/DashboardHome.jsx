import React, { useState, useEffect } from 'react';
import { Calendar, ArrowUpRight, CheckCircle2, Ticket, BellRing, Clock, MapPin } from 'lucide-react';
import axios from 'axios';
import './DashboardHome.css';

export default function DashboardHome() {
  const [userName, setUserName] = useState("Attendee");
  const [greeting, setGreeting] = useState("Welcome");
  
  // Dynamic admin events state
  const [adminEvents, setAdminEvents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);

  useEffect(() => {
    // Login page se saved user name
    const storedName = localStorage.getItem("userName");
    const isNewUser = localStorage.getItem("isNewUser");

    if (storedName) {
      setUserName(storedName);
    }

    if (isNewUser === "true") {
      setGreeting("Welcome");
    } else {
      setGreeting("Welcome Back");
    }

    // Admin ke banaye hue public events fetch karna
    const fetchAdminEvents = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/events");
        if (response.data.success) {
          setAdminEvents(response.data.events);
        }
      } catch (err) {
        console.error("Error fetching admin events:", err);
      } finally {
        setLoadingEvents(false);
      }
    };

    fetchAdminEvents();
  }, []);

  // Event Register Handler (Without Navigation)
  const handleRegisterEvent = async (eventId) => {
    try {
      const response = await axios.post("http://localhost:5000/api/events/attendee/register-event", { eventId });
      if (response.data.success) {
        alert("Successfully registered for the event! 🎉 Ticket booked successfully.");
      } else {
        alert(response.data.message || "Registration failed.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      alert("Failed to register. Please check your backend connection.");
    }
  };

  const recentActivities = [
    {
      id: 1,
      title: "Logged into Attendee Portal",
      time: "Just now",
      type: "login"
    },
    {
      id: 2,
      title: "Viewed dashboard overview",
      time: "A few moments ago",
      type: "system"
    },
  ];

  return (
    <div className="dashboard-home">
      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div>
          <h1>{greeting}, {userName}! 🚀</h1>
          <p>
            Here is a quick overview of your event activities, upcoming sessions,
            and recent updates.
          </p>
        </div>

        <div className="banner-badge">
          <span>VIP Pass Active</span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon-box cyan">
            <Ticket className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <p className="stat-card-title">Available Events</p>
            <h3 className="stat-card-value">{adminEvents.length}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box blue">
            <Calendar className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="stat-card-title">Upcoming Sessions</p>
            <h3 className="stat-card-value">6</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-box purple">
            <BellRing className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <p className="stat-card-title">Unread Notifications</p>
            <h3 className="stat-card-value highlight">2</h3>
          </div>
        </div>
      </div>

      {/* Lower Section Grid */}
      <div className="dashboard-lower-grid">
        <div className="content-card">
          <div className="card-header">
            <h3>Recent Activities</h3>
            <span className="card-sub">Latest updates on your profile</span>
          </div>

          <div className="activity-list">
            {recentActivities.map((act) => (
              <div key={act.id} className="activity-item">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />

                <div className="activity-info">
                  <p className="activity-title">{act.title}</p>
                  <span className="activity-time">{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Admin Events / Spotlight Card Section */}
        <div className="content-card spotlight-card">
          <div className="card-header">
            <h3>Explore Admin Events</h3>
            <span className="card-sub">Live from Database</span>
          </div>

          <div className="spotlight-body" style={{ maxHeight: "350px", overflowY: "auto" }}>
            {loadingEvents ? (
              <p style={{ color: "#aaa" }}>Loading events...</p>
            ) : adminEvents.length === 0 ? (
              <p style={{ color: "#aaa" }}>No events created by admin yet.</p>
            ) : (
              adminEvents.map((ev) => (
                <div key={ev._id} style={{ marginBottom: "20px", paddingBottom: "15px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                  <h4 style={{ color: "#38bdf8", marginBottom: "5px" }}>{ev.title || ev.name}</h4>
                  
                  <p className="spotlight-loc" style={{ margin: "4px 0" }}>
                    📅 {ev.date || ev.startDate} | ⏰ {ev.time || ev.startTime || "10:00 AM"}
                  </p>
                  <p className="spotlight-loc" style={{ margin: "4px 0 10px 0" }}>
                    📍 {ev.location || ev.venue}
                  </p>

                  <button 
                    className="spotlight-btn" 
                    onClick={() => handleRegisterEvent(ev._id)}
                    style={{ width: "100%", justifyContent: "center", cursor: "pointer" }}
                  >
                    Register / Book Ticket
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}