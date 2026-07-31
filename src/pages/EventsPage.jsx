import React, { useState, useMemo } from "react";
import { Search, Calendar, Tag, MapPin, ArrowRight } from "lucide-react";
import "./EventsPage.css";
import FluidBackground from "../components/FluidBackground";

/* ---------------- REUSABLE GLASS CARD ---------------- */

const GlassCard = ({ children, className = "" }) => {
  return <div className={`glass-card ${className}`}>{children}</div>;
};

/* ---------------- EVENT CARD ---------------- */

const EventCard = ({ event, onView }) => {
  return (
    <GlassCard className="event-card">
      <div className="event-image-wrapper">
        <img src={event.image} alt={event.title} />
        <span className="event-category">{event.category}</span>
      </div>

      <div className="event-content">
        <div className="event-meta">
          <span><Calendar size={14} /> {event.date}</span>
          <span><MapPin size={14} /> {event.location}</span>
        </div>

        <h3>{event.title}</h3>
        <p>{event.description}</p>
      </div>

      <div className="event-footer">
        <button className="primary-btn" onClick={() => onView(event)}>
          View Details <ArrowRight size={14} />
        </button>
      </div>
    </GlassCard>
  );
};

/* ---------------- MODAL ---------------- */

const Modal = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <img src={event.image} alt={event.title} />

        <div className="modal-content">
          <h2>{event.title}</h2>
          <p className="modal-meta">
            {event.category} • {event.date}
          </p>
          <p className="modal-location">
            <MapPin size={16} /> {event.location}
          </p>
          <p className="modal-description">{event.description}</p>

          <div className="modal-actions">
            <button className="secondary-btn" onClick={onClose}>
              Close
            </button>
            <button
              className="primary-btn"
              onClick={() => {
                alert(`Registered for ${event.title}`);
                onClose();
              }}
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- MAIN PAGE ---------------- */

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const CATEGORIES = ["All", "Technology", "Business", "Design"];

  const ALL_EVENTS = [/* same data as yours */];

  const filteredEvents = useMemo(() => {
    return ALL_EVENTS.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || event.category === selectedCategory;
      const matchesDate = selectedDate ? event.date === selectedDate : true;
      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [searchQuery, selectedCategory, selectedDate]);

  return (
    <div className="events-page">
      <FluidBackground />
      <div className="hero-overlay" />

      <div className="content-wrapper">

        <header className="page-header">
          <h1>Upcoming Events</h1>
          <p>Discover and explore premium industry events.</p>
        </header>

        {/* FILTER BAR */}
        <GlassCard className="filter-bar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="category-filter">
            <Tag size={16} />
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={selectedCategory === cat ? "active" : ""}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="date-filter">
            <Calendar size={16} />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
        </GlassCard>

        {/* EVENTS GRID */}
        <div className="events-grid">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onView={setSelectedEvent}
            />
          ))}
        </div>
      </div>

      <Modal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
    </div>
  );
}