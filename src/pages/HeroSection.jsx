import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FluidBackground from "../components/FluidBackground";
import { useNavigate } from "react-router-dom";
import "./HeroSection.css"; // Import the new CSS

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ isActive, onScrollToAbout }) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const btnRef = useRef(null);
  const badgeRef = useRef(null);
  const statsRef = useRef([]);
  const contentRef = useRef(null);
  const authNavRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!isActive) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(badgeRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" });
      gsap.fromTo(authNavRef.current, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: 0.15, ease: "power3.out" });
      gsap.fromTo(titleRef.current, { y: 90, opacity: 0, scale: 0.92 }, { y: 0, opacity: 1, scale: 1, duration: 1.4, ease: "power4.out" });
      gsap.fromTo(subRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, delay: 0.25, duration: 1, ease: "power3.out" });
      gsap.fromTo(btnRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, delay: 0.5, duration: 0.9, ease: "power3.out" });

      gsap.fromTo(
        statsRef.current,
        { y: 60, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.12, delay: 0.75, duration: 0.9, ease: "back.out(1.7)" }
      );

      gsap.to(contentRef.current, {
        y: 180, scale: 0.86, opacity: 0.15, rotateX: 18, transformPerspective: 1000, ease: "none",
        scrollTrigger: { trigger: heroRef.current, start: "top top", end: "bottom top", scrub: 1.2 }
      });
    }, heroRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <section ref={heroRef} className="hero-section">
      <FluidBackground />
      <div className="hero-overlay" />

      {/* TOP RIGHT NAVIGATION */}
      <div ref={authNavRef} className="hero-auth-nav">
        <button className="hero-auth-btn hero-auth-ghost" onClick={() => navigate("/SignInPage")}>Sign In</button>
        <button className="hero-auth-btn hero-auth-solid" onClick={() => navigate("/SignUpPage")}>Sign Up</button>
      </div>

      <div ref={contentRef} className="hero-content">
        <div ref={badgeRef} className="hero-badge">
          <span className="badge-dot" />
          <span className="badge-text">Premium Exhibition Platform</span>
        </div>

        <h1 ref={titleRef} className="hero-title">
          <span className="title-white">Event</span>
          <span className="title-gradient">Sphere</span>
        </h1>

        <div className="hero-divider">
          <div className="divider-line line-right" />
          <div className="divider-diamond" />
          <div className="divider-line line-left" />
        </div>

        <p ref={subRef} className="hero-subtitle">
          Create unforgettable <span className="subtitle-highlight">luxury exhibitions</span> with immersive booth experiences, interactive floor plans, and AI-powered engagement.
        </p>

        <div ref={btnRef} className="hero-btn-group">
          {/* EXPLORE BUTTON -> Navigates to GalleryPage */}
          <button
            className="btn-explore"
            onClick={() => navigate("/GalleryPage")}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const rotateY = ((x - rect.width / 2) / rect.width) * 25;
              const rotateX = -((y - rect.height / 2) / rect.height) * 25;
              e.currentTarget.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.08)`;
              e.currentTarget.style.setProperty("--x", `${x}px`);
              e.currentTarget.style.setProperty("--y", `${y}px`);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)";
            }}
          >
            <div className="liquid-glow" style={{ left: "calc(var(--x) - 96px)", top: "calc(var(--y) - 96px)" }} />
            <div className="shine" style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg,transparent 25%,rgba(255,255,255,.5) 50%,transparent 75%)", backgroundSize: "250% 100%", animation: "shine 3s linear infinite" }} />
            
            <div style={{ position: "absolute", inset: 0, borderRadius: "999px", padding: "2px", background: "linear-gradient(90deg,#22d3ee,#67e8f9,#ffffff,#67e8f9,#22d3ee)", backgroundSize: "300%", animation: "borderMove 4s linear infinite", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />

            {[...Array(8)].map((_, i) => (
              <span key={i} className="particle" style={{ position: "absolute", width: `${4 + Math.random() * 5}px`, height: `${4 + Math.random() * 5}px`, left: `${10 + Math.random() * 80}%`, top: `${20 + Math.random() * 60}%`, animation: `float ${2 + Math.random() * 3}s ease-in-out infinite`, animationDelay: `${Math.random() * 2}s`, backgroundColor: "#67e8f9", borderRadius: "50%" }} />
            ))}

            <span className="explore-text">EXPLORE PLATFORM →</span>
            <div style={{ position: "absolute", inset: 0, borderRadius: "999px", border: "2px solid rgba(103,232,249,.4)", animation: "pulseRing 2.5s infinite" }} />
          </button>

          {/* WATCH BUTTON -> Scrolls to AboutSection via callback prop */}
          <button
            className="watch-btn"
            onClick={onScrollToAbout}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              const rotateY = ((x - rect.width / 2) / rect.width) * 18;
              const rotateX = -((y - rect.height / 2) / rect.height) * 18;
              e.currentTarget.style.transform = `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translateY(-8px) scale(1.08)`;
              e.currentTarget.style.setProperty("--x", `${x}px`);
              e.currentTarget.style.setProperty("--y", `${y}px`);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg) translateY(0px) scale(1)";
            }}
          >
            <div className="aurora"></div>
            <div className="shine"></div>
            {[...Array(10)].map((_, i) => (
              <span key={i} className="particle" style={{ left: `${10 + Math.random() * 80}%`, top: `${15 + Math.random() * 70}%`, animationDelay: `${Math.random() * 2}s` }} />
            ))}
            <span className="play-icon">▶</span>
            <span className="btn-text">WATCH EXPERIENCE</span>
            <div className="pulse-ring"></div>
          </button>
        </div>

        {/* STATS SECTION */}
        <div className="hero-stats-wrapper">
          {[
            { label: "Visitors", value: 250, suffix: "K+" },
            { label: "Countries", value: 75, suffix: "+" },
            { label: "Exhibitors", value: 1800, suffix: "+" },
            { label: "Booths", value: 950, suffix: "+" },
          ].map((item, i) => (
            <div key={item.label} ref={(el) => (statsRef.current[i] = el)} className="stats-card">
              <div className="card-glow"></div>
              <div className="card-shine"></div>
              <p className="stats-label">{item.label}</p>
              <h2 className="stats-number" data-target={item.value} data-suffix={item.suffix}>0</h2>
              <div className="stats-line"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}