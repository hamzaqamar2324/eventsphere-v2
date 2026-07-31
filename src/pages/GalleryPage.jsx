import React, { useState } from "react";
import { Image as ImageIcon, Video, Filter, X, Eye, Play } from "lucide-react";
import FluidBackground from "../components/FluidBackground";

const GlassCard = ({ children, className = "" }) => {
  return <div className={`glass-card ${className}`}>{children}</div>;
};

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxData, setLightboxData] = useState(null);

  // Gallery Items Data
  const galleryItems = [
    {
      id: 1,
      title: "Keynote Arena Opening",
      category: "Photos",
      event: "Tech Summit 2026",
      type: "image",
      url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000",
      accent: "#3b82f6"
    },
    {
      id: 2,
      title: "Immersive AI Workshop",
      category: "Videos",
      event: "AI Expo",
      type: "video",
      url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1000",
      accent: "#22d3ee"
    },
    {
      id: 3,
      title: "Networking & Innovation Lounge",
      category: "Photos",
      event: "Startup Meetup",
      type: "image",
      url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000",
      accent: "#60a5fa"
    },
    {
      id: 4,
      title: "Spatial Computing Demo",
      category: "Videos",
      event: "Tech Summit 2026",
      type: "video",
      url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1000",
      accent: "#3b82f6"
    },
    {
      id: 5,
      title: "Panel Discussion on Future Tech",
      category: "Photos",
      event: "AI Expo",
      type: "image",
      url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1000",
      accent: "#22d3ee"
    },
    {
      id: 6,
      title: "Closing Ceremony Highlights",
      category: "Photos",
      event: "Startup Meetup",
      type: "image",
      url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000",
      accent: "#60a5fa"
    }
  ];

  const categories = ["All", "Photos", "Videos", "Tech Summit 2026", "AI Expo", "Startup Meetup"];

  const filteredItems = activeFilter === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter || item.event === activeFilter);

  return (
    <div className="gallery-page custom-scroll" style={{ position: 'relative', width: '100%', height: '100vh', overflowY: 'auto', padding: '80px 40px 60px 40px', boxSizing: 'border-box' }}>
      
      <FluidBackground />
      <div className="hero-overlay" />

      {/* Main Content Wrapper */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        
        {/* 1. Hero Banner */}
        <header style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', marginBottom: '12px' }}>
            <ImageIcon size={14} color="#60a5fa" />
            <span style={{ color: '#60a5fa', fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Visual Archive</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, color: '#fff', marginBottom: '8px' }}>
            Event <span style={{ background: 'linear-gradient(135deg, #60a5fa, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Gallery</span>
          </h1>
          <p style={{ color: 'rgba(148,163,184,0.75)', fontSize: '1rem', maxWidth: '650px', margin: '0 auto' }}>
            Explore immersive moments, keynote highlights, and cutting-edge showcases from our global exhibitions.
          </p>
        </header>

        {/* 4. Filter by Event / Category */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', margin: '10px 0' }}>
          {categories.map((cat, index) => {
            const isActive = activeFilter === cat;
            return (
              <button
                key={index}
                onClick={() => setActiveFilter(cat)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '100px',
                  fontSize: '12.5k',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  background: isActive ? 'linear-gradient(135deg, #3b82f6, #22d3ee)' : 'rgba(255,255,255,0.03)',
                  color: isActive ? '#fff' : 'rgba(203,213,225,0.8)',
                  border: isActive ? '1px solid transparent' : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: isActive ? '0 4px 15px rgba(59,130,246,0.3)' : 'none'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2 & 3. Event Photos & Videos Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
          {filteredItems.map((item) => (
            <GlassCard key={item.id} accent={item.accent} style={{ padding: '12px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative', overflow: 'hidden' }}>
              
              <div 
                onClick={() => setLightboxData(item)}
                style={{ position: 'relative', width: '100%', height: '220px', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer' }}
              >
                <img src={item.url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} 
                     onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                     onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity 0.3s ease' }}
                     onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
                     onMouseLeave={(e) => e.currentTarget.style.opacity = 0}
                >
                  <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.4)' }}>
                    {item.type === 'video' ? <Play size={20} color="#fff" /> : <Eye size={20} color="#fff" />}
                  </div>
                </div>

                <span style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '10.5px', padding: '4px 10px', borderRadius: '6px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {item.event}
                </span>
              </div>

              <div style={{ padding: '0 4px 4px 4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ color: '#fff', fontSize: '15px', fontWeight: 700, margin: '0 0 2px' }}>{item.title}</h3>
                  <p style={{ color: 'rgba(148,163,184,0.65)', fontSize: '12px', margin: 0 }}>Category: {item.category}</p>
                </div>
                {item.type === 'video' ? <Video size={18} color="#22d3ee" /> : <ImageIcon size={18} color="#3b82f6" />}
              </div>

            </GlassCard>
          ))}
        </div>

        {/* 5. Image Preview (Lightbox) Modal */}
        {lightboxData && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={() => setLightboxData(null)}>
            <div style={{ position: 'relative', maxWidth: '900px', width: '100%', background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '20px', boxSizing: 'border-box' }} onClick={(e) => e.stopPropagation()}>
              
              <button 
                onClick={() => setLightboxData(null)}
                style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
              >
                <X size={20} color="#fff" />
              </button>

              <div style={{ width: '100%', height: '450px', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px' }}>
                <img src={lightboxData.url} alt={lightboxData.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ color: '#fff', fontSize: '18px', fontWeight: 800, margin: '0 0 4px' }}>{lightboxData.title}</h2>
                  <p style={{ color: 'rgba(148,163,184,0.7)', fontSize: '13px', margin: 0 }}>Event: {lightboxData.event} • Type: {lightboxData.category}</p>
                </div>
                <span style={{ fontSize: '12px', padding: '6px 14px', borderRadius: '8px', background: `${lightboxData.accent}20`, color: lightboxData.accent, border: `1px solid ${lightboxData.accent}40` }}>
                  High Resolution
                </span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}