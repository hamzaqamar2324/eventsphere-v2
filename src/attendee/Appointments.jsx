import React, { useState } from "react";
import { CalendarClock, PlusCircle, CheckCircle, Clock, Video, X, User, Calendar, MessageSquare } from "lucide-react";
import "./Appointments.css";

export default function Appointments() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state for requesting a new meeting
  const [formData, setFormData] = useState({
    attendeeName: "",
    topic: "",
    date: "",
    time: "",
    type: "1-on-1 Mentorship"
  });

  // Mock Data for Meetings
  const [upcomingMeetings, setUpcomingMeetings] = useState([
    {
      id: 1,
      title: "Cloud Infrastructure Scaling Strategy",
      person: "Sarah Jenkins (CTO, TechCorp)",
      date: "August 2, 2026",
      time: "10:30 AM - 11:00 AM",
      type: "1-on-1 Mentorship",
      status: "Confirmed",
      link: "https://zoom.us/j/mockmeeting1"
    },
    {
      id: 2,
      title: "DevOps Pipeline Optimization",
      person: "Michael Chang (Lead Architect)",
      date: "August 4, 2026",
      time: "02:00 PM - 02:30 PM",
      type: "Technical Consultation",
      status: "Pending Approval",
      link: "#"
    }
  ]);

  const [meetingHistory, setMeetingHistory] = useState([
    {
      id: 101,
      title: "Introductory Networking & AI Trends",
      person: "David Miller (AI Researcher)",
      date: "July 20, 2026",
      time: "11:00 AM - 11:30 AM",
      status: "Completed"
    }
  ]);

  // Handle Request Meeting Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.attendeeName || !formData.topic || !formData.date || !formData.time) return;

    const newMeeting = {
      id: Date.now(),
      title: formData.topic,
      person: formData.attendeeName,
      date: formData.date,
      time: formData.time,
      type: formData.type,
      status: "Pending Approval",
      link: "#"
    };

    setUpcomingMeetings([newMeeting, ...upcomingMeetings]);
    setFormData({ attendeeName: "", topic: "", date: "", time: "", type: "1-on-1 Mentorship" });
    setIsModalOpen(false);
  };

  return (
    <div className="appointments-container">
      {/* Header Section */}
      <div className="appointments-header">
        <div>
          <h2>Appointments & 1-on-1 Meetings</h2>
          <p>Schedule meetings with speakers, request consultations, and track your history.</p>
        </div>

        <button className="request-meeting-main-btn" onClick={() => setIsModalOpen(true)}>
          <PlusCircle className="w-4 h-4 mr-2" /> Request New Meeting
        </button>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="appointments-tabs">
        <button 
          className={`appt-tab-btn ${activeTab === "upcoming" ? "active" : ""}`}
          onClick={() => setActiveTab("upcoming")}
        >
          <Clock className="w-4 h-4 mr-1.5" /> Upcoming Meetings ({upcomingMeetings.length})
        </button>
        <button 
          className={`appt-tab-btn ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          <CheckCircle className="w-4 h-4 mr-1.5" /> Meeting History ({meetingHistory.length})
        </button>
      </div>

      {/* Content Section */}
      <div className="appointments-content-grid">
        {activeTab === "upcoming" ? (
          upcomingMeetings.length === 0 ? (
            <div className="no-appointments-box">
              <CalendarClock className="w-12 h-12 text-cyan-400 mb-3" />
              <h3>No Upcoming Meetings</h3>
              <p>You have no scheduled meetings right now. Click the button above to request one.</p>
            </div>
          ) : (
            upcomingMeetings.map((meeting) => (
              <div key={meeting.id} className="appointment-card">
                <div className="appt-card-top">
                  <span className="appt-type-badge">{meeting.type}</span>
                  <span className={`appt-status-badge ${meeting.status === "Confirmed" ? "confirmed" : "pending"}`}>
                    {meeting.status}
                  </span>
                </div>

                <h3 className="appt-title">{meeting.title}</h3>
                <p className="appt-person"><User className="w-3.5 h-3.5 mr-1 text-cyan-400 inline" /> {meeting.person}</p>

                <div className="appt-meta-info">
                  <span><Calendar className="w-3.5 h-3.5 mr-1 text-cyan-400 inline" /> {meeting.date}</span>
                  <span><Clock className="w-3.5 h-3.5 mr-1 text-cyan-400 inline" /> {meeting.time}</span>
                </div>

                <div className="appt-card-actions">
                  {meeting.status === "Confirmed" ? (
                    <a href={meeting.link} target="_blank" rel="noopener noreferrer" className="join-meeting-btn">
                      <Video className="w-4 h-4 mr-1.5" /> Join Video Call
                    </a>
                  ) : (
                    <button className="waiting-approval-btn" disabled>
                      Waiting for Speaker Confirmation
                    </button>
                  )}
                </div>
              </div>
            ))
          )
        ) : (
          meetingHistory.length === 0 ? (
            <div className="no-appointments-box">
              <CheckCircle className="w-12 h-12 text-cyan-400 mb-3" />
              <h3>No Meeting History</h3>
              <p>Your past completed meetings will appear here.</p>
            </div>
          ) : (
            meetingHistory.map((history) => (
              <div key={history.id} className="appointment-card history-card">
                <div className="appt-card-top">
                  <span className="appt-type-badge completed-badge">Completed Session</span>
                  <span className="appt-date-small">{history.date}</span>
                </div>

                <h3 className="appt-title">{history.title}</h3>
                <p className="appt-person"><User className="w-3.5 h-3.5 mr-1 text-cyan-400 inline" /> {history.person}</p>
                <p className="appt-time-history"><Clock className="w-3.5 h-3.5 mr-1 text-slate-400 inline" /> {history.time}</p>
              </div>
            ))
          )
        )}
      </div>

      {/* Request Meeting Modal */}
      {isModalOpen && (
        <div className="appt-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="appt-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
              <X className="w-5 h-5 text-slate-400" />
            </button>

            <h2>Request New Meeting</h2>
            <p className="modal-sub">Fill out the details to request a 1-on-1 session with a speaker or expert.</p>

            <form onSubmit={handleSubmit} className="appt-form">
              <div className="form-group">
                <label>Meeting Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="form-input"
                >
                  <option value="1-on-1 Mentorship">1-on-1 Mentorship</option>
                  <option value="Technical Consultation">Technical Consultation</option>
                  <option value="Business Partnership">Business Partnership</option>
                </select>
              </div>

              <div className="form-group">
                <label>Speaker / Expert Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.attendeeName}
                  onChange={(e) => setFormData({ ...formData, attendeeName: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label>Discussion Topic</label>
                <input 
                  type="text" 
                  placeholder="e.g. Cloud Architecture Discussion"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Preferred Date</label>
                  <input 
                    type="date" 
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Preferred Time</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 03:00 PM"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="submit-request-btn">
                Submit Meeting Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}