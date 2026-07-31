import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Globe } from "lucide-react";
import FluidBackground from "../components/FluidBackground";
import "./ContactPage.css"; // Make sure to create and import this CSS file

// FIXED: GlassCard now accepts all props (including `style`) and passes them to the div
const GlassCard = ({ children, className = "", ...props }) => {
  return (
    <div className={`glass-card ${className}`} {...props}>
      {children}
    </div>
  );
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) return;
    setIsSubmitted(true);
    setFormData({ fullName: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="contact-page custom-scroll">
      <FluidBackground />
      <div className="hero-overlay" />

      <div className="contact-content-wrapper">
        {/* Header */}
        <header className="contact-header">
          <div className="header-badge">
            <Globe size={14} color="#22d3ee" />
            <span>Home / Contact Us</span>
          </div>
          <h1 className="main-heading">
            Get in Touch with <span className="gradient-text">Our Team</span>
          </h1>
          <p className="sub-heading">
            Have queries regarding registrations, corporate exhibition booths, or general support? Reach out to us anytime.
          </p>
        </header>

        {/* Main Grid: Contact Info + Form */}
        <div className="contact-grid">
          
          {/* Left Column: Contact Information & Office Details */}
          <div className="contact-left-col">
            
            {/* Contact Details Card */}
            <GlassCard className="contact-details-card">
              <h3 className="card-title">Contact Information</h3>
              
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={20} /></div>
                <div>
                  <h4>Office Address</h4>
                  <p>Metro Convention Center, Suite 402, Global Tech Avenue, Cityscape.</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><Phone size={20} /></div>
                <div>
                  <h4>Phone Number</h4>
                  <p>+1 (800) 555-EXPO / +1 (555) 382-9011</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><Mail size={20} /></div>
                <div>
                  <h4>Email Address</h4>
                  <p>support@globalexposummit.com</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><Clock size={20} /></div>
                <div>
                  <h4>Working Hours</h4>
                  <p>Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                </div>
              </div>
            </GlassCard>

            {/* Support Policy & Social Media Card */}
            <GlassCard className="policy-card">
              <h3 className="card-title">Support & Response Policy</h3>
              <p>
                We prioritize all exhibitor inquiries and attendee support tickets. Our average response time is under <strong>24 hours</strong> during operational business days.
              </p>
              
              <div className="social-section">
                <h4>Connect on Social Media</h4>
                <div className="social-links">
                  {['Facebook', 'Instagram', 'LinkedIn', 'X (Twitter)'].map((social, idx) => (
                    <a
                      key={idx}
                      href="#social"
                      onClick={(e) => e.preventDefault()}
                      className="social-link"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </GlassCard>

          </div>

          {/* Right Column: Contact Form & Google Map */}
          <div className="contact-right-col">
            
            {/* Contact Form Card */}
            <GlassCard className="form-card">
              <h3 className="card-title">Send Us a Message</h3>
              <p className="form-subtitle">
                Fill out the form below and our team will get back to you promptly.
              </p>

              {isSubmitted ? (
                <div className="success-message">
                  <CheckCircle2 size={20} /> Thank you! Your message has been sent successfully.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input 
                        type="text" 
                        name="fullName"
                        required
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Subject</label>
                      <input 
                        type="text" 
                        name="subject"
                        placeholder="Exhibitor Inquiry / Support"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Message *</label>
                    <textarea 
                      name="message"
                      required
                      rows={4}
                      placeholder="Write your message here..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="submit-btn">
                    <Send size={16} /> Send Message
                  </button>

                </form>
              )}
            </GlassCard>

            {/* Google Map Placeholder */}
            <GlassCard className="map-card">
              <div className="map-placeholder">
                <MapPin size={24} color="#22d3ee" />
                <span className="map-title">Interactive Convention Center Map</span>
                <span className="map-address">Metro Convention Center, Global Tech Avenue</span>
              </div>
            </GlassCard>

          </div>

        </div>
      </div>
    </div>
  );
}