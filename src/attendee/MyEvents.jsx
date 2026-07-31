import React, { useState } from "react";
import { Calendar, QrCode, XCircle, Clock, MapPin, CheckCircle2 } from "lucide-react";
import "./MyEvents.css";

export default function MyEvents() {
  const [activeSubTab, setActiveSubTab] = useState("registered");
  const [selectedTicket, setSelectedTicket] = useState(null);

  // Mock Data for Registered Events
  const [registeredEvents, setRegisteredEvents] = useState([
    {
      id: 1,
      title: "Global Tech & AI Summit 2026",
      date: "August 15, 2026",
      time: "10:00 AM - 04:00 PM",
      location: "Expo Center, Hall A",
      status: "Upcoming",
      ticketId: "ES-2026-8891",
    },
    {
      id: 2,
      title: "Full-Stack Web Masterclass",
      date: "August 22, 2026",
      time: "02:00 PM - 06:00 PM",
      location: "Virtual Online Hall",
      status: "Registered",
      ticketId: "ES-2026-9420",
    },
  ]);

  const handleCancelRegistration = (id) => {
    if (window.confirm("Are you sure you want to cancel your registration for this event?")) {
      setRegisteredEvents(registeredEvents.filter(ev => ev.id !== id));
    }
  };

  return (
    <div className="my-events-container">
      {/* Page Header */}
      <div className="my-events-header">
        <div>
          <h2>My Events Portal</h2>
          <p>Manage your registered events, access QR tickets, and check live event statuses.</p>
        </div>

        {/* Sub-navigation tabs matching your structure */}
        <div className="my-events-subtabs">
          <button 
            className={`subtab-btn ${activeSubTab === "registered" ? "active" : ""}`}
            onClick={() => setActiveSubTab("registered")}
          >
            Registered Events
          </button>
          <button 
            className={`subtab-btn ${activeSubTab === "status" ? "active" : ""}`}
            onClick={() => setActiveSubTab("status")}
          >
            Event Status
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="events-content-area">
        {registeredEvents.length === 0 ? (
          <div className="no-events-box">
            <Calendar className="w-12 h-12 text-cyan-400 mb-3" />
            <h3>No Registered Events Found</h3>
            <p>You haven't registered for any events yet. Explore upcoming sessions to join!</p>
          </div>
        ) : (
          <div className="events-grid">
            {registeredEvents.map((event) => (
              <div key={event.id} className="event-card-item">
                <div className="event-card-top">
                  <span className={`status-badge ${event.status.toLowerCase()}`}>
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> {event.status}
                  </span>
                  <span className="ticket-number">Ticket: {event.ticketId}</span>
                </div>

                <h3 className="event-title">{event.title}</h3>

                <div className="event-meta">
                  <div className="meta-row">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    <span>{event.date}</span>
                  </div>
                  <div className="meta-row">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    <span>{event.time}</span>
                  </div>
                  <div className="meta-row">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span>{event.location}</span>
                  </div>
                </div>

                <div className="event-card-actions">
                  <button 
                    className="action-btn qr-btn"
                    onClick={() => setSelectedTicket(event)}
                  >
                    <QrCode className="w-4 h-4 mr-1.5" /> View QR Ticket
                  </button>
                  <button 
                    className="action-btn cancel-btn"
                    onClick={() => handleCancelRegistration(event.id)}
                  >
                    <XCircle className="w-4 h-4 mr-1.5" /> Cancel Registration
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* QR Ticket Modal popup */}
      {selectedTicket && (
        <div className="qr-modal-overlay" onClick={() => setSelectedTicket(null)}>
          <div className="qr-modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Digital Entry Pass</h3>
            <p className="modal-event-name">{selectedTicket.title}</p>
            
            <div className="qr-code-box">
              {/* Simulated QR Code placeholder using clean styling */}
              <div className="qr-box-inner">
                <QrCode className="w-32 h-32 text-cyan-400" />
              </div>
              <span className="qr-id-text">{selectedTicket.ticketId}</span>
            </div>

            <p className="qr-instruction">Scan this QR code at the entrance gate for instant check-in.</p>
            
            <button className="close-modal-btn" onClick={() => setSelectedTicket(null)}>
              Close Pass
            </button>
          </div>
        </div>
      )}
    </div>
  );
}