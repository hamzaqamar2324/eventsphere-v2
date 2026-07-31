import React, { useState } from "react";
import { BookOpen, Search, Calendar, User, ArrowRight, X, Clock, Tag } from "lucide-react";
import FluidBackground from "../components/FluidBackground";

const GlassCard = ({ children, className = "" }) => {
  return <div className={`glass-card ${className}`}>{children}</div>;
};

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeBlog, setActiveBlog] = useState(null);

  // Blog Articles Data
  const articles = [
    {
      id: 1,
      title: "The Rise of Spatial Computing in Global Exhibitions",
      category: "Technology",
      date: "June 24, 2026",
      author: "Dr. Elena Vance",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=1000",
      accent: "#3b82f6",
      excerpt: "Discover how spatial computing, augmented reality, and next-gen neural displays are completely reshaping physical exhibitions.",
      content: "Spatial computing is no longer a futuristic sci-fi concept; it is the core driver of modern immersive exhibitions. By blending digital overlays seamlessly into physical environments, brands can now tell multi-dimensional stories that engage every human sense. In this article, we explore the architectural shifts required to host spatial computing environments and what it means for enterprise-level event organizers."
    },
    {
      id: 2,
      title: "Architecting Minimalist Luxury in Modern Trade Shows",
      category: "Design",
      date: "June 18, 2026",
      author: "Marcus Sterling",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000",
      accent: "#22d3ee",
      excerpt: "Less is more. Learn how architectural minimalism and dynamic projection mapping create unforgettable multi-sensory showcases.",
      content: "When designing high-end corporate booths or convention spaces, clutter is the ultimate enemy. Minimalist design allows structural elements, sophisticated lighting, and clean lines to speak volumes. Through strategic use of negative space and curated digital integration, luxury brands are achieving massive psychological impact with minimal physical footprint."
    },
    {
      id: 3,
      title: "Scaling Venture Capital Connections at Tech Summits",
      category: "Business",
      date: "June 12, 2026",
      author: "Sophia Martinez",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=1000",
      accent: "#60a5fa",
      excerpt: "A comprehensive guide for startups on maximizing ROI, investor networking, and securing venture alignments at global expos.",
      content: "Trade shows and global summits represent prime real estate for early-stage and hyper-growth enterprises seeking venture backing. However, walking the floor aimlessly rarely yields results. Effective venture scaling requires targeted pre-scheduling, crystal-clear pitch decks, and an aggressive follow-up framework designed to convert brief encounters into long-term financial partnerships."
    }
  ];

  const categories = ["All", "Technology", "Design", "Business"];

  // Filter articles based on search query and category
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="blog-page custom-scroll" style={{ position: 'relative', width: '100%', height: '100vh', overflowY: 'auto', padding: '80px 40px 60px 40px', boxSizing: 'border-box' }}>
      
      <FluidBackground />
      <div className="hero-overlay" />

      {/* Main Content Wrapper */}
      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        
        {/* 1. Hero Banner */}
        <header style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '100px', background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)', marginBottom: '12px' }}>
            <BookOpen size={14} color="#60a5fa" />
            <span style={{ color: '#60a5fa', fontSize: '11px', fontFamily: 'monospace', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Insights & Articles</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, color: '#fff', marginBottom: '8px' }}>
            Our <span style={{ background: 'linear-gradient(135deg, #60a5fa, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Journal</span>
          </h1>
          <p style={{ color: 'rgba(148,163,184,0.75)', fontSize: '1rem', maxWidth: '650px', margin: '0 auto' }}>
            Expert perspectives, architectural breakthroughs, and strategies driving the evolution of global event ecosystems.
          </p>
        </header>

        {/* 4. Search Blog & Categories Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', background: 'rgba(15, 23, 42, 0.45)', padding: '16px 24px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(16px)' }}>
          
          {/* Categories */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {categories.map((cat, index) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={index}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: isActive ? 'linear-gradient(135deg, #3b82f6, #22d3ee)' : 'rgba(255,255,255,0.03)',
                    color: isActive ? '#fff' : 'rgba(203,213,225,0.8)',
                    border: isActive ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', width: '280px' }}>
            <Search size={16} color="rgba(148,163,184,0.6)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '10px',
                padding: '8px 12px 8px 36px',
                color: '#fff',
                fontSize: '13px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

        </div>

        {/* 2. Latest Articles Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px' }}>
          {filteredArticles.map((article) => (
            <GlassCard key={article.id} accent={article.accent} style={{ padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              
              <div style={{ position: 'relative', width: '100%', height: '200px', borderRadius: '12px', overflow: 'hidden' }}>
                <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '10.5px', padding: '4px 10px', borderRadius: '6px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', color: article.accent, border: `1px solid ${article.accent}40` }}>
                  {article.category}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11.5px', color: 'rgba(148,163,184,0.7)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} color={article.accent} /> {article.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} color={article.accent} /> {article.readTime}</span>
                </div>

                <h3 style={{ color: '#fff', fontSize: '16px', fontWeight: 700, margin: 0, lineHeight: 1.4 }}>{article.title}</h3>
                <p style={{ color: 'rgba(148,163,184,0.75)', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>{article.excerpt}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <span style={{ fontSize: '12px', color: 'rgba(203,213,225,0.9)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <User size={13} color={article.accent} /> {article.author}
                </span>
                
                <button 
                  onClick={() => setActiveBlog(article)}
                  style={{ background: 'transparent', border: 'none', color: article.accent, fontSize: '12.5px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
                >
                  Read Article <ArrowRight size={14} />
                </button>
              </div>

            </GlassCard>
          ))}
        </div>

        {/* 5. Blog Details Modal */}
        {activeBlog && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(2, 6, 23, 0.85)', backdropFilter: 'blur(16px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }} onClick={() => setActiveBlog(null)}>
            <div style={{ position: 'relative', maxWidth: '850px', width: '100%', maxHeight: '90vh', overflowY: 'auto', background: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '32px', boxSizing: 'border-box' }} className="custom-scroll" onClick={(e) => e.stopPropagation()}>
              
              <button 
                onClick={() => setActiveBlog(null)}
                style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}
              >
                <X size={20} color="#fff" />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontSize: '11px', padding: '4px 10px', borderRadius: '6px', background: `${activeBlog.accent}20`, color: activeBlog.accent, border: `1px solid ${activeBlog.accent}40` }}>
                  {activeBlog.category}
                </span>
                <span style={{ fontSize: '12px', color: 'rgba(148,163,184,0.7)' }}>• {activeBlog.date}</span>
              </div>

              <h2 style={{ color: '#fff', fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.3 }}>{activeBlog.title}</h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', fontSize: '13px', color: 'rgba(203,213,225,0.8)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14} color={activeBlog.accent} /> By {activeBlog.author}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} color={activeBlog.accent} /> {activeBlog.readTime}</span>
              </div>

              <div style={{ width: '100%', height: '320px', borderRadius: '12px', overflow: 'hidden', marginBottom: '24px' }}>
                <img src={activeBlog.image} alt={activeBlog.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', color: 'rgba(203,213,225,0.85)', fontSize: '15px', lineHeight: 1.8 }}>
                <p style={{ margin: 0 }}>{activeBlog.content}</p>
                <p style={{ margin: 0 }}>
                  As organizations pivot toward hybrid engagement models, staying ahead of these trends determines whether an exhibition becomes an unforgettable industry milestone or simply another forgettable conference. Keep exploring our journal for deep-dive technical case studies.
                </p>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}