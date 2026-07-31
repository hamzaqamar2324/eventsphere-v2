import React, { useState } from "react";
import { HelpCircle, Search, ChevronDown, MessageSquarePlus, Send, CheckCircle2 } from "lucide-react";
import FluidBackground from "../components/FluidBackground";

const GlassCard = ({ children, className = "" }) => {
  return <div className={`glass-card ${className}`}>{children}</div>;
};

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openAccordion, setOpenAccordion] = useState(null);

  // Feedback Form State
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const categories = ["All", "General", "Registration", "Payment", "Exhibitor", "Account"];

  // FAQ Data categorized properly
  const faqData = [
    {
      id: 1,
      category: "General",
      question: "What is the global exhibition dates and venue location?",
      answer: "The main expo event takes place from August 15–18, 2026, at the Metro Convention Center. All virtual sessions are accessible globally via our secure platform."
    },
    {
      id: 2,
      category: "General",
      question: "How can I access the event schedule and breakout sessions?",
      answer: "You can view the full timeline under the 'Events' section or via your dashboard after signing in, where you can bookmark custom sessions."
    },
    {
      id: 3,
      category: "Registration",
      question: "How do I register for the upcoming global expo summit?",
      answer: "Click on the 'Sign Up' button at the top right, fill in your professional credentials, and choose your attendee tier to complete registration."
    },
    {
      id: 4,
      category: "Registration",
      question: "Can I transfer my conference pass to a colleague?",
      answer: "Pass transfers are permitted up to 7 days before the event. Go to your Account Settings or contact support to update ticket holder details."
    },
    {
      id: 5,
      category: "Payment",
      question: "What payment methods are accepted for ticket purchases?",
      answer: "We accept all major credit/debit cards (Visa, MasterCard, American Express), PayPal, and secure corporate wire transfers for bulk purchases."
    },
    {
      id: 6,
      category: "Payment",
      question: "Are refunds available if I am unable to attend?",
      answer: "Full refunds are available up to 30 days prior to the event start date. After that, passes become non-refundable but transferable."
    },
    {
      id: 7,
      category: "Exhibitor",
      question: "How can my company book a custom exhibition booth?",
      answer: "Exhibitors can navigate to the Admin/Exhibitor portal or submit an inquiry through the contact channel to reserve standard or premium virtual/physical booths."
    },
    {
      id: 8,
      category: "Exhibitor",
      question: "What media assets are required for virtual booth setups?",
      answer: "You will need a high-res company logo, promotional video banner, product catalog PDFs, and a team roster with contact details."
    },
    {
      id: 9,
      category: "Account",
      question: "How do I reset my account password?",
      answer: "On the Sign In page, click 'Forgot Password' and enter your registered email address to receive a secure recovery link instantly."
    },
    {
      id: 10,
      category: "Account",
      question: "Can I update my company profile and professional bio?",
      answer: "Yes, log into your profile dashboard and navigate to Account Settings to edit your personal or corporate credentials at any time."
    }
  ];

  // Filter FAQs based on category and search query
  const filteredFaqs = faqData.filter(faq => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    setFeedbackSubmitted(true);
    setFeedbackText("");
    setTimeout(() => setFeedbackSubmitted(false), 4000);
  };

  return (
    <div className="faq-page custom-scroll" style={{ position: 'relative', width: '100%', height: '100vh', overflowY: 'auto', padding: '80px 40px 60px 40px', boxSizing: 'border-box' }}>
      
      <FluidBackground />
      <div className="hero-overlay" />

      {/* Main Container */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1100px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        
        {/* 1. Hero Banner */}
        <header style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.25)', marginBottom: '12px' }}>
            <HelpCircle size={14} color="#22d3ee" />
            <span style={{ color: '#22d3ee', fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Help & Knowledge Base</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, color: '#fff', marginBottom: '8px' }}>
            Frequently Asked <span style={{ background: 'linear-gradient(135deg, #22d3ee, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Questions</span>
          </h1>
          <p style={{ color: 'rgba(148,163,184,0.75)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
            Find clear answers regarding registrations, exhibition guidelines, payments, and account controls.
          </p>
        </header>

        {/* 2. Search Question Bar & Categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(15, 23, 42, 0.45)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(16px)' }}>
          
          {/* Search Input */}
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={18} color="rgba(148,163,184,0.6)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search your question here (e.g., tickets, refunds, booths)..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '12px',
                padding: '12px 16px 12px 48px',
                color: '#fff',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Categories Buttons (General, Registration, Payment, Exhibitor, Account) */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {categories.map((cat, index) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={index}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: isActive ? 'linear-gradient(135deg, #22d3ee, #3b82f6)' : 'rgba(255,255,255,0.03)',
                    color: isActive ? '#0f172a' : 'rgba(203,213,225,0.8)',
                    border: isActive ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* 3-7. Questions Accordion List (General, Registration, Payment, Exhibitor, Account) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openAccordion === faq.id;
              return (
                <GlassCard key={faq.id} style={{ borderRadius: '12px', overflow: 'hidden', transition: 'all 0.3s ease' }}>
                  <button
                    onClick={() => setOpenAccordion(isOpen ? null : faq.id)}
                    style={{
                      width: '100%',
                      padding: '18px 20px',
                      background: 'transparent',
                      border: 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      cursor: 'pointer',
                      textAlign: 'left',
                      gap: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '10px', padding: '3px 8px', borderRadius: '4px', background: 'rgba(34,211,238,0.1)', color: '#22d3ee', border: '1px solid rgba(34,211,238,0.2)', fontFamily: 'monospace' }}>
                        {faq.category}
                      </span>
                      <span style={{ color: '#fff', fontSize: '15px', fontWeight: 600 }}>{faq.question}</span>
                    </div>
                    <ChevronDown size={18} color="#22d3ee" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease', flexShrink: 0 }} />
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 20px 18px 20px', color: 'rgba(148,163,184,0.85)', fontSize: '13.5px', lineHeight: 1.6, borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px' }}>
                      {faq.answer}
                    </div>
                  )}
                </GlassCard>
              );
            })
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: 'rgba(148,163,184,0.6)', fontSize: '14px' }}>
              No matching questions found. Try searching another keyword or submit your feedback below!
            </div>
          )}
        </div>

        {/* 8. Feedback Section */}
        <GlassCard style={{ padding: '24px', borderRadius: '16px', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MessageSquarePlus size={20} color="#22d3ee" />
            <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 700, margin: 0 }}>Still have a question or want to share feedback?</h3>
          </div>
          <p style={{ color: 'rgba(148,163,184,0.75)', fontSize: '13px', margin: 0 }}>
            Send us your thoughts or queries directly. Our support team responds within 24 hours.
          </p>

          {feedbackSubmitted ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', borderRadius: '10px', background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.3)', color: '#34d399', fontSize: '13px' }}>
              <CheckCircle2 size={16} /> Thank you! Your feedback or query has been successfully submitted.
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <input 
                type="text"
                placeholder="Type your question or feedback..."
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                style={{
                  flexGrow: 1,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#fff',
                  fontSize: '13px',
                  outline: 'none',
                  minWidth: '240px'
                }}
              />
              <button 
                type="submit"
                style={{
                  padding: '10px 20px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
                  color: '#0f172a',
                  fontSize: '13px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'opacity 0.2s ease'
                }}
              >
                <Send size={14} /> Submit
              </button>
            </form>
          )}
        </GlassCard>

      </div>
    </div>
  );
}