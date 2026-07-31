import React, { useState } from "react";
import { Mic, Calendar, BookOpen, Mail, Globe, MapPin } from "lucide-react";
import FluidBackground from "../components/FluidBackground";
import "./SpeakersPage.css"; // Make sure to create and use this CSS file

// FIXED: The GlassCard now accepts and passes down all props (like `style`) to the div
const GlassCard = ({ children, className = "", ...props }) => {
  return (
    <div className={`glass-card ${className}`} {...props}>
      {children}
    </div>
  );
};

export default function SpeakersPage() {
  const [selectedSpeaker, setSelectedSpeaker] = useState(0);

  const speakers = [
    {
      id: 1,
      name: "Dr. Elena Vance",
      role: "Chief AI Architect",
      company: "NeuralNext Global",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
      accent: "#3b82f6",
      bio: "Dr. Elena Vance is a pioneering researcher in generative AI and immersive virtual environments with over 15 years of leadership experience. Having spearheaded projects at top-tier tech institutions, she focuses on bridging the gap between human cognition and automated intelligence in massive exhibition ecosystems.",
      sessions: [
        { title: "The Future of AI in Immersive Exhibitions", time: "Day 1 - 10:00 AM", location: "Main Arena Hall A" },
        { title: "Neural Networks & Next-Gen Spatial Computing", time: "Day 2 - 02:30 PM", location: "Workshop Room 3" }
      ],
      details: {
        email: "elena.vance@neuralnext.io",
        website: "www.elenavance.ai",
        expertise: ["Artificial Intelligence", "Spatial Computing", "Human-Computer Interaction"]
      }
    },
    {
      id: 2,
      name: "Marcus Sterling",
      role: "Head of Experiential Design",
      company: "Aura Spaces",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600",
      accent: "#22d3ee",
      bio: "Marcus Sterling has redefined physical and digital brand integrations for global luxury brands. His work combines architectural minimalism with dynamic digital projection mapping, creating unforgettable multi-sensory brand showcases across 40+ international summits.",
      sessions: [
        { title: "Architecting Luxury in Digital Spaces", time: "Day 1 - 01:15 PM", location: "Design Pavilion B" },
        { title: "Lighting, Space, and Emotion in Expo Design", time: "Day 3 - 11:00 AM", location: "Main Arena Hall A" }
      ],
      details: {
        email: "m.sterling@auraspaces.com",
        website: "www.marcussterling.design",
        expertise: ["Spatial Design", "Brand Experience", "Interactive Environments"]
      }
    },
    {
      id: 3,
      name: "Sophia Martinez",
      role: "VP of Global Partnerships",
      company: "Nexus Ventures",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
      accent: "#60a5fa",
      bio: "Sophia Martinez is a strategic powerhouse specializing in scaling technological enterprises and multi-million dollar venture alignments. She plays a pivotal role in connecting high-growth startups with enterprise-level exhibition sponsors.",
      sessions: [
        { title: "Venture Scaling in Modern Tech Ecosystems", time: "Day 2 - 11:30 AM", location: "Executive Lounge C" }
      ],
      details: {
        email: "sophia@nexusventures.org",
        website: "www.sophiamartinez.dev",
        expertise: ["Venture Capital", "Global Expansion", "Strategic Partnerships"]
      }
    }
  ];

  const currentSpeaker = speakers[selectedSpeaker];

  return (
    <div className="speakers-page custom-scroll">
      
      <FluidBackground />
      <div className="hero-overlay" />

      {/* Main Content Wrapper */}
      <div className="speakers-content-wrapper">
        
        {/* Header */}
        <header style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', marginBottom: '12px' }}>
            <Mic size={14} color="#60a5fa" />
            <span style={{ color: '#60a5fa', fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Keynote Luminaries</span>
          </div>
          <h1 className="main-heading">
            Featured <span style={{ background: 'linear-gradient(135deg, #60a5fa, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Speakers</span>
          </h1>
          <p className="sub-heading">
            Meet the visionaries, architects, and industry leaders shaping the future of global exhibitions.
          </p>
        </header>

        {/* Speakers Selection Grid - Now responsive via CSS */}
        <div className="speakers-selection-grid">
          {speakers.map((speaker, index) => {
            const isSelected = selectedSpeaker === index;
            return (
              <div key={speaker.id} onClick={() => setSelectedSpeaker(index)} style={{ cursor: 'pointer' }}>
                <GlassCard style={{ padding: '18px 20px', display: 'flex', alignItems: 'center', gap: '16px', border: isSelected ? `2px solid ${speaker.accent}` : '1px solid rgba(255,255,255,0.08)', background: isSelected ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.02)', borderRadius: '14px' }}>
                  <img src={speaker.image} alt={speaker.name} style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: `2px solid ${speaker.accent}`, flexShrink: 0 }} />
                  <div style={{ overflow: 'hidden' }}>
                    <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 700, margin: '0 0 3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{speaker.name}</h3>
                    <p style={{ color: 'rgba(148,163,184,0.7)', fontSize: '12px', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{speaker.role}</p>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>

        {/* Detailed Section Container - Now responsive via CSS */}
        <div className="speaker-details-grid">
          
          {/* Column 1: Speaker Profile Card */}
          <GlassCard style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px', borderRadius: '16px' }}>
            <div style={{ textAlign: 'center' }}>
              <img src={currentSpeaker.image} alt={currentSpeaker.name} style={{ width: '110px', height: '110px', borderRadius: '16px', objectFit: 'cover', border: `2px solid ${currentSpeaker.accent}`, marginBottom: '14px', boxShadow: `0 10px 30px ${currentSpeaker.accent}30` }} />
              <h2 style={{ color: '#fff', fontSize: '19px', fontWeight: 800, margin: '0 0 4px' }}>{currentSpeaker.name}</h2>
              <p style={{ color: currentSpeaker.accent, fontSize: '12.5px', fontWeight: 600, margin: '0 0 4px' }}>{currentSpeaker.role}</p>
              <p style={{ color: 'rgba(148,163,184,0.65)', fontSize: '12px', margin: 0 }}>{currentSpeaker.company}</p>
            </div>

            <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h4 style={{ color: '#f1f5f9', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>Contact Details</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: 'rgba(203,213,225,0.85)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', wordBreak: 'break-all' }}>
                  <Mail size={14} color={currentSpeaker.accent} style={{ flexShrink: 0 }} />
                  <span>{currentSpeaker.details.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', wordBreak: 'break-all' }}>
                  <Globe size={14} color={currentSpeaker.accent} style={{ flexShrink: 0 }} />
                  <span>{currentSpeaker.details.website}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h4 style={{ color: '#f1f5f9', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', margin: 0 }}>Expertise</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {currentSpeaker.details.expertise.map((exp, i) => (
                  <span key={i} style={{ fontSize: '11.5px', padding: '4px 10px', borderRadius: '6px', background: `${currentSpeaker.accent}15`, color: currentSpeaker.accent, border: `1px solid ${currentSpeaker.accent}30` }}>
                    {exp}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Column 2: Biography & Sessions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <GlassCard style={{ padding: '28px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                <BookOpen size={18} color={currentSpeaker.accent} />
                <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 700, margin: 0 }}>Biography</h3>
              </div>
              <p style={{ color: 'rgba(203,213,225,0.8)', fontSize: '14px', lineHeight: 1.75, margin: 0 }}>
                {currentSpeaker.bio}
              </p>
            </GlassCard>

            <GlassCard style={{ padding: '28px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Calendar size={18} color={currentSpeaker.accent} />
                <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 700, margin: 0 }}>Assigned Sessions</h3>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {currentSpeaker.sessions.map((session, index) => (
                  <div key={index} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h4 style={{ color: '#f1f5f9', fontSize: '14px', fontWeight: 600, margin: 0 }}>{session.title}</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', sm: 'row', gap: '8px', sm: '18px', fontSize: '12px', color: 'rgba(148,163,184,0.7)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={13} color={currentSpeaker.accent} /> {session.time}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><MapPin size={13} color={currentSpeaker.accent} /> {session.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

          </div>
        </div>
      </div>
    </div>
  );
}