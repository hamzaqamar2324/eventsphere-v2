import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import FluidBackground from "../components/FluidBackground";

// ============================================================
// PARTICLE SYSTEM
// ============================================================
const ParticleSystem = ({ isActive, color = '99,179,237' }) => {
  const canvasRef = useRef();
  const animationRef = useRef();

  useEffect(() => {
    if (!isActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.r = Math.random() * 1.8 + 0.4;
        this.o = Math.random() * 0.3 + 0.05;
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${this.o})`;
        ctx.fill();
      }
    }

    const particles = Array.from({ length: 50 }, () => new Particle());
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${color},${0.04 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.4;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationRef.current = requestAnimationFrame(animate);
    };
    animate();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animationRef.current); window.removeEventListener('resize', resize); };
  }, [isActive, color]);

  return <canvas ref={canvasRef} style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0 }} />;
};

// ============================================================
// ANIMATED COUNTER
// ============================================================
const AnimatedCounter = ({ target, suffix = '', isActive, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) { setCount(0); return; }
    let start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isActive, target, duration]);
  return <>{count}{suffix}</>;
};

// ============================================================
// TILT CARD
// ============================================================
const TiltCard = ({ children, glow = 'rgba(59,130,246,0.2)' }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const ref = useRef();
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    setTilt({
      x: ((e.clientY - r.top - r.height / 2) / r.height) * 10,
      y: -((e.clientX - r.left - r.width / 2) / r.width) * 10,
    });
  };
  return (
    
    <div ref={ref} style={{ perspective:'800px' }}
      onMouseMove={onMove} onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x:0, y:0 }); setHovered(false); }}>
      <div style={{
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${hovered ? 12 : 0}px)`,
        transition: hovered ? 'transform 0.08s ease-out' : 'transform 0.4s ease-out',
        boxShadow: hovered ? `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${glow}` : '0 8px 24px rgba(0,0,0,0.3)',
        borderRadius: '16px', height: '100%',
      }}>
        {children}
      </div>
    </div>
  );
};

// ============================================================
// GLASS CARD
// ============================================================
const GlassCard = ({ children, accent = '#3b82f6', style = {}, onClick, hoverable = true }) => {
  const ref = useRef();
  const onEnter = () => { if (hoverable && ref.current) ref.current.style.borderColor = `${accent}40`; };
  const onLeave = () => { if (hoverable && ref.current) ref.current.style.borderColor = 'rgba(148,163,184,0.08)'; };
  return (
    <div ref={ref} onClick={onClick} style={{
      borderRadius:'20px', overflow:'hidden',
      background:'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(30,41,59,0.82) 100%)',
      border:'1px solid rgba(148,163,184,0.08)',
      backdropFilter:'blur(20px)',
      transition:'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <div style={{ height:'2px', background:`linear-gradient(90deg, ${accent}, ${accent}66, transparent)` }} />
      {children}
    </div>
  );
};

// ============================================================
// NAV CONFIG
// ============================================================
const SECTIONS = [
  { id:'intro',   label:'Introduction',  accent:'#3b82f6', particleColor:'99,179,237' },
  { id:'mission', label:'Mission',       accent:'#8b5cf6', particleColor:'139,92,246' },
  { id:'vision',  label:'Vision',        accent:'#f59e0b', particleColor:'245,158,11' },
  { id:'team',    label:'Team',          accent:'#10b981', particleColor:'52,211,153' },
  { id:'history', label:'History',       accent:'#f43f5e', particleColor:'244,63,94' },
];

// ============================================================
// SECTION 1: INTRODUCTION
// ============================================================
const IntroSection = ({ isActive }) => {
  const ref = useRef();
  useEffect(() => {
    if (!isActive || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll('.anim'),
      { y:30, opacity:0 }, { y:0, opacity:1, duration:0.6, stagger:0.08, ease:'power3.out' });
  }, [isActive]);

  const stats = [
    { val:250, suffix:'K+', label:'Annual Visitors', icon:'👥' },
    { val:1800, suffix:'+', label:'Exhibitors', icon:'🏢' },
    { val:75, suffix:'+', label:'Countries', icon:'🌍' },
    { val:99, suffix:'.9%', label:'Uptime SLA', icon:'⚡' },
  ];

  const pillars = [
    { title:'Global Reach', desc:'Operating across 75+ countries with localized infrastructure, multilingual support teams, and regional data centers ensuring zero-latency experiences for every participant worldwide.', accent:'#3b82f6', icon:'🌐' },
    { title:'Cutting-Edge Tech', desc:'AI-powered matchmaking engines, real-time sentiment analytics, blockchain-verified transactions, and predictive ROI modeling — technology that turns events into intelligent ecosystems.', accent:'#8b5cf6', icon:'🧠' },
    { title:'Trusted Partner', desc:'Strategic partnerships with 500+ Fortune 500 companies, 30+ government bodies, and international organizations including WTO, UNESCO, and World Economic Forum.', accent:'#10b981', icon:'🤝' },
    { title:'Award Winning', desc:'50+ international awards including Best Event Platform (TechCrunch), Most Innovative Tech (Forbes), Global Business Excellence (Harvard Business Review), and Red Dot Design Award.', accent:'#f59e0b', icon:'🏆' },
  ];

  const capabilities = [
    { title:'Virtual Events', desc:'Immersive 3D environments with spatial audio, avatar-based networking, and virtual exhibition halls supporting 100K+ concurrent attendees.', accent:'#06b6d4' },
    { title:'Hybrid Experiences', desc:'Seamlessly bridging physical and digital — live streaming, real-time translation, and interactive Q&A connecting in-person and remote audiences.', accent:'#8b5cf6' },
    { title:'Exhibition Management', desc:'End-to-end booth design tools, lead capture CRM integration, attendee heat-mapping, and automated follow-up sequences for exhibitors.', accent:'#10b981' },
    { title:'Conference Operations', desc:'Multi-track scheduling, speaker management, session recording, AI-transcription, and post-event content distribution across 50+ platforms.', accent:'#f59e0b' },
    { title:'Analytics & Insights', desc:'Real-time dashboards tracking engagement metrics, networking density, content popularity, and predictive attendee behavior modeling.', accent:'#f43f5e' },
    { title:'Security & Compliance', desc:'ISO 27001 certified, SOC 2 Type II compliant, GDPR-ready with end-to-end encryption, blockchain audit trails, and zero-trust architecture.', accent:'#0ea5e9' },
  ];

  return (
    
    
    <div ref={ref} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
      {/* Hero */}
      <div className="anim">
        <GlassCard accent='#3b82f6' hoverable={false} style={{ padding:'40px 44px', position:'relative' }}>
          <div style={{ position:'absolute', top:'-80px', right:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'absolute', bottom:'-50px', left:'-30px', width:'200px', height:'200px', borderRadius:'50%', background:'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'100px', background:'rgba(59,130,246,0.12)', border:'1px solid rgba(59,130,246,0.25)', marginBottom:'16px' }}>
              <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#60a5fa', boxShadow:'0 0 6px #60a5fa' }} />
              <span style={{ color:'#60a5fa', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase' }}>Est. 2010 • Global Leader</span>
            </div>
            <h2 style={{ fontSize:'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight:900, color:'#fff', lineHeight:1.15, marginBottom:'14px' }}>
              We Are{' '}
              <span style={{ background:'linear-gradient(135deg, #60a5fa, #22d3ee)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>EventSphere</span>
            </h2>
            <p style={{ color:'rgba(203,213,225,0.65)', fontSize:'clamp(0.85rem, 1.2vw, 1rem)', lineHeight:1.8, maxWidth:'560px', margin:0 }}>
              The world's most advanced event management ecosystem — bridging visionaries and opportunities across 250K+ professionals, 1,800+ exhibitors, and 75+ countries through technology-driven immersive experiences.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Stats */}
      <div className="anim" style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'12px' }}>
        {stats.map((s, i) => (
          <GlassCard key={i} accent='#3b82f6' style={{ padding:'20px', textAlign:'center' }}>
            <div style={{ fontSize:'20px', marginBottom:'6px' }}>{s.icon}</div>
            <div style={{ fontSize:'clamp(1.3rem, 2vw, 1.8rem)', fontWeight:900, color:'#fff', lineHeight:1 }}>
              <AnimatedCounter target={s.val} suffix={s.suffix} isActive={isActive} />
            </div>
            <div style={{ color:'rgba(148,163,184,0.55)', fontSize:'11px', marginTop:'6px', fontWeight:500 }}>{s.label}</div>
          </GlassCard>
        ))}
      </div>

      {/* Core Pillars */}
      <div className="anim" style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'12px' }}>
        {pillars.map((p, i) => (
          <TiltCard key={i} glow={`${p.accent}30`}>
            <GlassCard accent={p.accent} hoverable={false} style={{ padding:'24px', height:'100%' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'10px' }}>
                <span style={{ fontSize:'18px' }}>{p.icon}</span>
                <h3 style={{ color:'#f1f5f9', fontWeight:700, fontSize:'15px', margin:0 }}>{p.title}</h3>
              </div>
              <p style={{ color:'rgba(148,163,184,0.6)', fontSize:'12.5px', lineHeight:1.7, margin:0 }}>{p.desc}</p>
              <div style={{ marginTop:'16px', height:'2px', borderRadius:'2px', background:`linear-gradient(90deg, ${p.accent}, transparent)` }} />
            </GlassCard>
          </TiltCard>
        ))}
      </div>

      {/* Capabilities Grid */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Platform Capabilities</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'10px' }}>
          {capabilities.map((c, i) => (
            <GlassCard key={i} accent={c.accent} style={{ padding:'18px 20px' }}>
              <h4 style={{ color:c.accent, fontWeight:700, fontSize:'13px', marginBottom:'6px' }}>{c.title}</h4>
              <p style={{ color:'rgba(148,163,184,0.5)', fontSize:'11.5px', lineHeight:1.65, margin:0 }}>{c.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* CEO Quote */}
      <div className="anim">
        <GlassCard accent='#3b82f6' hoverable={false} style={{ padding:'32px 36px', textAlign:'center', position:'relative' }}>
          <div style={{ fontSize:'48px', color:'rgba(99,179,237,0.15)', lineHeight:0.8, marginBottom:'10px', fontFamily:'Georgia, serif' }}>"</div>
          <blockquote style={{ color:'rgba(226,232,240,0.75)', fontSize:'clamp(0.9rem, 1.4vw, 1.1rem)', fontStyle:'italic', fontWeight:300, lineHeight:1.8, maxWidth:'580px', margin:'0 auto 12px' }}>
            We don{"'"}t just organize events — we architect the infrastructure of human connection. Every platform we build, every algorithm we train, every experience we craft serves one purpose: to ensure that no great idea ever dies in isolation.
          </blockquote>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:'10px' }}>
            <div style={{ width:'36px', height:'36px', borderRadius:'10px', background:'linear-gradient(135deg, #3b82f6, #06b6d4)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'12px', fontWeight:900 }}>AC</div>
            <div>
              <div style={{ color:'rgba(226,232,240,0.7)', fontSize:'12px', fontWeight:600 }}>Alexander Chen</div>
              <div style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px' }}>CEO & Co-Founder</div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

// ============================================================
// SECTION 2: MISSION
// ============================================================
const MissionSection = ({ isActive }) => {
  const ref = useRef();
  useEffect(() => {
    if (!isActive || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll('.anim'),
      { y:30, opacity:0 }, { y:0, opacity:1, duration:0.6, stagger:0.08, ease:'power3.out' });
  }, [isActive]);

  const commitments = [
    { no:'01', title:'Connect Globally', color:'#3b82f6', desc:'Breaking geographical, linguistic, and cultural barriers by creating seamless connections between exhibitors and attendees across 75+ countries with real-time multilingual support, localized content delivery, and regional networking algorithms.', icon:'🌐' },
    { no:'02', title:'Empower Innovators', color:'#8b5cf6', desc:'Providing cutting-edge AI analytics, predictive matchmaking, and data-driven ROI tools that empower businesses of every size — from solo entrepreneurs to multinational conglomerates — to maximize their strategic event impact.', icon:'💡' },
    { no:'03', title:'Drive Sustainability', color:'#10b981', desc:'Pioneering eco-conscious event management through carbon-neutral operations, digital-first material distribution, sustainable venue certification programs, and partnerships with 200+ green-certified suppliers worldwide.', icon:'🌱' },
    { no:'04', title:'Ensure Inclusivity', color:'#f43f5e', desc:'Building platforms that democratize access — from grassroots startups to Fortune 500 enterprises — ensuring equal opportunity, accessibility compliance (WCAG 2.1 AA), and affordability across every economic strata.', icon:'♿' },
    { no:'05', title:'Foster Innovation', color:'#f59e0b', desc:"Creating environments where creativity thrives — hackathon arenas, innovation labs, startup pitch stages, and cross-industry collision spaces designed to birth tomorrow's breakthroughs through structured serendipity.", icon:'🚀' },
    { no:'06', title:'Guarantee Security', color:'#0ea5e9', desc:'Enterprise-grade infrastructure with blockchain-verified transactions, end-to-end AES-256 encryption, ISO 27001 certification, SOC 2 Type II compliance, and zero-trust architecture protecting every data point and interaction.', icon:'🔒' },
  ];

  const impacts = [
    { metric:'2.5M+', label:'Connections Made', desc:'Professional relationships forged through our AI matchmaking engine', color:'#3b82f6' },
    { metric:'$4.2B', label:'Deal Value', desc:'Total transaction value facilitated through our platform globally', color:'#8b5cf6' },
    { metric:'98%', label:'Client Retention', desc:'Annual renewal rate — highest in the global event technology industry', color:'#10b981' },
    { metric:'140K', label:'CO₂ Offset', desc:'Tons of carbon offset through our sustainability initiatives since 2018', color:'#f59e0b' },
  ];

  return (
    <div ref={ref} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
      {/* Hero */}
      <div className="anim">
        <GlassCard accent='#8b5cf6' hoverable={false} style={{ padding:'40px 44px', position:'relative' }}>
          <div style={{ position:'absolute', top:'-80px', right:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'100px', background:'rgba(139,92,246,0.12)', border:'1px solid rgba(139,92,246,0.25)', marginBottom:'16px' }}>
              <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#a78bfa', boxShadow:'0 0 6px #a78bfa' }} />
              <span style={{ color:'#a78bfa', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase' }}>Our Mission</span>
            </div>
            <h2 style={{ fontSize:'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight:900, color:'#fff', lineHeight:1.15, marginBottom:'14px' }}>
              Redefining How the{' '}
              <span style={{ background:'linear-gradient(135deg, #a78bfa, #c4b5fd)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>World Connects</span>
            </h2>
            <p style={{ color:'rgba(203,213,225,0.65)', fontSize:'clamp(0.85rem, 1.2vw, 1rem)', lineHeight:1.8, maxWidth:'560px', margin:0 }}>
              Our mission is singular in purpose yet boundless in scope — to create a world where every idea finds its audience, every innovation meets its investor, and every professional discovers their next breakthrough through technology-enabled human connection.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Mission Commitments */}
      <div className="anim" style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'12px' }}>
        {commitments.map((c, i) => (
          <TiltCard key={i} glow={`${c.color}25`}>
            <GlassCard accent={c.color} hoverable={false} style={{ padding:'22px', height:'100%', position:'relative' }}>
              <span style={{ position:'absolute', top:'8px', right:'12px', fontSize:'44px', fontWeight:900, color:`${c.color}12`, lineHeight:1, fontFamily:'monospace', userSelect:'none' }}>{c.no}</span>
              <div style={{ position:'relative', zIndex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
                  <span style={{ fontSize:'16px' }}>{c.icon}</span>
                  <h3 style={{ color:c.color, fontWeight:700, fontSize:'14px', margin:0 }}>{c.title}</h3>
                </div>
                <p style={{ color:'rgba(148,163,184,0.55)', fontSize:'11.5px', lineHeight:1.65, margin:0 }}>{c.desc}</p>
              </div>
              <div style={{ marginTop:'14px', height:'1.5px', borderRadius:'2px', background:`linear-gradient(90deg, ${c.color}, transparent)` }} />
            </GlassCard>
          </TiltCard>
        ))}
      </div>

      {/* Impact Metrics */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Mission Impact</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'12px' }}>
          {impacts.map((m, i) => (
            <GlassCard key={i} accent={m.color} style={{ padding:'18px', textAlign:'center' }}>
              <div style={{ color:'#fff', fontSize:'clamp(1.2rem, 1.8vw, 1.6rem)', fontWeight:900, lineHeight:1 }}>{m.metric}</div>
              <div style={{ color:m.color, fontSize:'11px', fontWeight:600, marginTop:'4px' }}>{m.label}</div>
              <div style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', marginTop:'4px', lineHeight:1.4 }}>{m.desc}</div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Mission Statement */}
      <div className="anim">
        <GlassCard accent='#8b5cf6' hoverable={false} style={{ padding:'28px 32px', textAlign:'center' }}>
          <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Core Mission Statement</p>
          <p style={{ color:'rgba(226,232,240,0.8)', fontSize:'clamp(0.9rem, 1.4vw, 1.05rem)', fontWeight:300, lineHeight:1.8, margin:0 }}>
            <span style={{ color:'#a78bfa', fontWeight:700 }}>To democratize</span> global event experiences by providing{' '}
            <span style={{ color:'#a78bfa', fontWeight:700 }}>accessible, innovative</span>, and{' '}
            <span style={{ color:'#a78bfa', fontWeight:700 }}>sustainable</span> platforms that transform how businesses grow, professionals connect, and ideas transcend borders — leaving no great mind disconnected.
          </p>
        </GlassCard>
      </div>
    </div>
  );
};

// ============================================================
// SECTION 3: VISION
// ============================================================
const VisionSection = ({ isActive }) => {
  const ref = useRef();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (!isActive || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll('.anim'),
      { y:30, opacity:0 }, { y:0, opacity:1, duration:0.6, stagger:0.08, ease:'power3.out' });
    const timer = setTimeout(() => setMounted(true), 400);
    return () => clearTimeout(timer);
  }, [isActive]);

  const roadmap = [
    { year:'2025', title:'AI-First Platform', progress:82, color:'#8b5cf6', desc:'Complete AI transformation — predictive matchmaking accuracy exceeding 94%, automated scheduling optimization, intelligent ROI forecasting, and natural language event planning assistants.', icon:'🤖' },
    { year:'2027', title:'Metaverse Integration', progress:48, color:'#3b82f6', desc:'Fully immersive virtual event worlds with spatial audio, haptic feedback, avatar-based networking, and hybrid reality venues where digital and physical experiences merge seamlessly.', icon:'🥽' },
    { year:'2029', title:'100 Countries', progress:30, color:'#10b981', desc:'Establishing permanent local presence in 100+ countries with region-specific solutions, cultural adaptation engines, local language AI, and partnerships with 500+ regional venue networks.', icon:'🌍' },
    { year:'2030', title:'Carbon Neutral', progress:18, color:'#f59e0b', desc:'Achieving complete carbon neutrality across all operations — zero-emission venues, renewable energy infrastructure, sustainable supply chain certification, and the global benchmark for green events.', icon:'🌱' },
  ];

  const values = [
    { title:'Integrity First', color:'#60a5fa', desc:'Every decision anchored in absolute transparency and unwavering ethical standards. We publish annual impact reports, maintain open audit trails, and hold ourselves to the highest accountability benchmarks.', icon:'⚖️' },
    { title:'Relentless Innovation', color:'#a78bfa', desc:"Perpetually pushing boundaries with R&D investment exceeding 20% of revenue annually. Our innovation labs run 50+ concurrent experiments, and we have filed 120+ patents in event technology.", icon:'🔬' },
    { title:'Excellence Always', color:'#34d399', desc:'Delivering 99.9% uptime SLA and white-glove customer experience that sets the global benchmark. Our NPS score of 82 is the highest in the industry — 3x the sector average.', icon:'⭐' },
    { title:'Partnership Driven', color:'#fbbf24', desc:"Building deep, long-term relationships where every client's success is our mission. Average client partnership duration: 6.2 years. 98% annual retention rate. We grow when our partners grow.", icon:'🤝' },
  ];

  const futureMetrics = [
    { metric:'$1B+', label:'Revenue Target by 2030', color:'#f59e0b' },
    { metric:'100+', label:'Countries by 2029', color:'#10b981' },
    { metric:'5M+', label:'Users by 2030', color:'#3b82f6' },
    { metric:'0', label:'Carbon Emissions by 2030', color:'#8b5cf6' },
  ];

  return (
    <div ref={ref} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
      {/* Hero */}
      <div className="anim">
        <GlassCard accent='#f59e0b' hoverable={false} style={{ padding:'40px 44px', position:'relative' }}>
          <div style={{ position:'absolute', bottom:'-80px', right:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle, rgba(245,158,11,0.18) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'100px', background:'rgba(245,158,11,0.12)', border:'1px solid rgba(245,158,11,0.25)', marginBottom:'16px' }}>
              <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#fbbf24', boxShadow:'0 0 6px #fbbf24' }} />
              <span style={{ color:'#fbbf24', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase' }}>Our Vision</span>
            </div>
            <h2 style={{ fontSize:'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight:900, color:'#fff', lineHeight:1.15, marginBottom:'14px' }}>
              Shaping The{' '}
              <span style={{ background:'linear-gradient(135deg, #fbbf24, #fb923c)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Future</span>{' '}
              of Events
            </h2>
            <p style={{ color:'rgba(203,213,225,0.65)', fontSize:'clamp(0.85rem, 1.2vw, 1rem)', lineHeight:1.8, maxWidth:'560px', margin:0 }}>
              By 2030, EventSphere will be the undisputed global infrastructure layer for all professional gatherings — powered by AI, extended reality, and sustainable technology that makes every connection meaningful.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Future Roadmap */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Strategic Roadmap 2025–2030</p>
        <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
          {roadmap.map((r, i) => (
            <GlassCard key={i} accent={r.color} style={{ padding:'18px 22px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'16px' }}>
                <div style={{ flexShrink:0, width:'52px', height:'52px', borderRadius:'12px', background:'rgba(15,23,42,0.8)', border:`1px solid ${r.color}30`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                  <span style={{ fontSize:'18px' }}>{r.icon}</span>
                  <span style={{ color:r.color, fontSize:'10px', fontFamily:'monospace', fontWeight:700, marginTop:'2px' }}>{r.year}</span>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'4px' }}>
                    <h4 style={{ color:'#f1f5f9', fontWeight:700, fontSize:'14px', margin:0 }}>{r.title}</h4>
                    <span style={{ color:r.color, fontSize:'13px', fontWeight:800 }}>{r.progress}%</span>
                  </div>
                  <p style={{ color:'rgba(148,163,184,0.5)', fontSize:'11.5px', lineHeight:1.6, margin:'0 0 10px' }}>{r.desc}</p>
                  <div style={{ height:'3px', background:'rgba(255,255,255,0.05)', borderRadius:'3px', overflow:'hidden' }}>
                    <div style={{ height:'100%', borderRadius:'3px', background:`linear-gradient(90deg, ${r.color}, ${r.color}88)`, width: mounted ? `${r.progress}%` : '0%', transition:'width 1.4s cubic-bezier(0.4,0,0.2,1)', boxShadow:`0 0 8px ${r.color}55` }} />
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Core Values */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Core Values</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'12px' }}>
          {values.map((v, i) => (
            <TiltCard key={i} glow={`${v.color}20`}>
              <GlassCard accent={v.color} hoverable={false} style={{ padding:'22px', height:'100%' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'8px' }}>
                  <span style={{ fontSize:'16px' }}>{v.icon}</span>
                  <h4 style={{ color:v.color, fontWeight:700, fontSize:'14px', margin:0 }}>{v.title}</h4>
                </div>
                <p style={{ color:'rgba(148,163,184,0.55)', fontSize:'11.5px', lineHeight:1.65, margin:0 }}>{v.desc}</p>
              </GlassCard>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Future Metrics */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>2030 Targets</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'12px' }}>
          {futureMetrics.map((m, i) => (
            <GlassCard key={i} accent={m.color} style={{ padding:'16px', textAlign:'center' }}>
              <div style={{ color:'#fff', fontSize:'clamp(1.1rem, 1.6vw, 1.4rem)', fontWeight:900 }}>{m.metric}</div>
              <div style={{ color:m.color, fontSize:'10px', fontWeight:600, marginTop:'4px' }}>{m.label}</div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// SECTION 4: TEAM
// ============================================================
const TEAM = [
  { name:'Alexander Chen', role:'Chief Executive Officer', dept:'Executive', avatar:'AC', gradient:['#3b82f6','#06b6d4'], glow:'rgba(59,130,246,0.4)', bio:'Visionary leader with 15+ years in enterprise tech. Former VP at Oracle and Salesforce. Stanford MBA. Led EventSphere from $50K seed to $200M+ valuation.', skills:['Strategy','Innovation','Leadership'] },
  { name:'Sarah Mitchell', role:'Chief Technology Officer', dept:'Technology', avatar:'SM', gradient:['#8b5cf6','#a855f7'], glow:'rgba(139,92,246,0.4)', bio:'Full-stack architect and AI researcher. PhD in Computer Science from MIT. Former principal engineer at Google DeepMind. Published 40+ papers on event intelligence algorithms.', skills:['AI/ML','Architecture','Cloud'] },
  { name:'Marcus Johnson', role:'Chief Operations Officer', dept:'Operations', avatar:'MJ', gradient:['#10b981','#14b8a6'], glow:'rgba(16,185,129,0.4)', bio:'Operations mastermind scaling businesses from startup to global enterprise. Former McKinsey consultant. Harvard Business School. Optimized processes across 75+ country operations.', skills:['Scaling','Process','Analytics'] },
  { name:'Priya Sharma', role:'Head of Design', dept:'Creative', avatar:'PS', gradient:['#f43f5e','#ec4899'], glow:'rgba(244,63,94,0.4)', bio:'Award-winning UX designer crafting experiences for 50M+ users globally. Former design lead at Airbnb and Figma. 12 Red Dot awards. TED speaker on inclusive design.', skills:['UX/UI','Branding','Research'] },
  { name:'David Kim', role:'VP of Sales', dept:'Business', avatar:'DK', gradient:['#f59e0b','#f97316'], glow:'rgba(245,158,11,0.4)', bio:'Revenue growth specialist with $500M+ in enterprise deals closed. Former VP Sales at HubSpot. Wharton MBA. Built sales teams across 30+ countries from zero to scale.', skills:['Sales','Strategy','Partnerships'] },
  { name:'Elena Rodriguez', role:'Head of Marketing', dept:'Marketing', avatar:'ER', gradient:['#0ea5e9','#3b82f6'], glow:'rgba(14,165,233,0.4)', bio:'Digital marketing pioneer with campaigns reaching 100M+ audience. Former CMO at Shopify. Columbia MBA. Built EventSphere brand from unknown to #1 in category awareness.', skills:['Growth','Content','SEO'] },
];

const TeamSection = ({ isActive }) => {
  const ref = useRef();
  const [activeCard, setActiveCard] = useState(null);
  useEffect(() => {
    if (!isActive || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll('.anim'),
      { y:30, opacity:0 }, { y:0, opacity:1, duration:0.6, stagger:0.08, ease:'power3.out' });
  }, [isActive]);

  const culture = [
    { title:'Remote-First', desc:'Work from anywhere in 75+ countries. Async culture with 4-hour overlap windows. Results-driven, not location-driven.', icon:'🏠', color:'#3b82f6' },
    { title:'Learning Budget', desc:'$5,000/year per employee for courses, conferences, books, and certifications. Unlimited access to our internal AI training platform.', icon:'📚', color:'#8b5cf6' },
    { title:'Wellness First', desc:'Mental health days, meditation rooms in every office, quarterly wellness retreats, and $2,000/year fitness budget for every team member.', icon:'🧘', color:'#10b981' },
    { title:'Equity for All', desc:'Every employee — from intern to executive — receives equity grants. We succeed together. 40% of equity reserved for team members.', icon:'💎', color:'#f59e0b' },
  ];

  const teamStats = [
    { val:'120+', label:'Team Members' },
    { val:'18+', label:'Nationalities' },
    { val:'40%', label:'Women in Tech' },
    { val:'6.2', label:'Avg. Tenure (yrs)' },
  ];

  return (
    <div ref={ref} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
      {/* Hero */}
      <div className="anim">
        <GlassCard accent='#10b981' hoverable={false} style={{ padding:'40px 44px', position:'relative' }}>
          <div style={{ position:'absolute', top:'-80px', left:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'100px', background:'rgba(16,185,129,0.12)', border:'1px solid rgba(16,185,129,0.25)', marginBottom:'16px' }}>
              <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#34d399', boxShadow:'0 0 6px #34d399' }} />
              <span style={{ color:'#34d399', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase' }}>Leadership Team</span>
            </div>
            <h2 style={{ fontSize:'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight:900, color:'#fff', lineHeight:1.15, marginBottom:'14px' }}>
              The Minds Behind{' '}
              <span style={{ background:'linear-gradient(135deg, #34d399, #14b8a6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>EventSphere</span>
            </h2>
            <p style={{ color:'rgba(203,213,225,0.65)', fontSize:'clamp(0.85rem, 1.2vw, 1rem)', lineHeight:1.8, maxWidth:'560px', margin:0 }}>
              World-class talent united by a single purpose — building technology that transforms how humanity connects, collaborates, and creates lasting impact across every border and boundary.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Team Grid */}
      <div className="anim" style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'12px' }}>
        {TEAM.map((m, i) => {
          const isOpen = activeCard === i;
          return (
            <GlassCard key={i} accent={m.gradient[0]} onClick={() => setActiveCard(isOpen ? null : i)}
              style={{ cursor:'pointer', border: isOpen ? `1px solid ${m.gradient[0]}50` : undefined, boxShadow: isOpen ? `0 0 30px ${m.glow}` : undefined, transition:'all 0.35s ease' }}>
              <div style={{ padding:'20px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'14px', marginBottom:'12px' }}>
                  <div style={{ position:'relative' }}>
                    <div style={{
                      width:'44px', height:'44px', borderRadius:'12px',
                      background:`linear-gradient(135deg, ${m.gradient[0]}, ${m.gradient[1]})`,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      color:'#fff', fontSize:'14px', fontWeight:900,
                      boxShadow:`0 4px 16px ${m.glow}`,
                    }}>{m.avatar}</div>
                    <div style={{ position:'absolute', top:'-2px', right:'-2px', width:'10px', height:'10px', background:'#22c55e', borderRadius:'50%', border:'2px solid rgba(15,23,42,1)' }} />
                  </div>
                  <div style={{ minWidth:0 }}>
                    <div style={{ color:'#f1f5f9', fontWeight:700, fontSize:'14px', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{m.name}</div>
                    <div style={{ color:'rgba(148,163,184,0.55)', fontSize:'11px' }}>{m.role}</div>
                  </div>
                </div>
                <div style={{ display:'inline-block', padding:'2px 8px', borderRadius:'6px', background:'rgba(148,163,184,0.06)', border:'1px solid rgba(148,163,184,0.1)', color:'rgba(148,163,184,0.45)', fontSize:'10px', marginBottom:'10px' }}>{m.dept}</div>
                <p style={{ color:'rgba(148,163,184,0.55)', fontSize:'11.5px', lineHeight:1.65, marginBottom:'10px' }}>{m.bio}</p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'4px', marginBottom:'10px' }}>
                  {m.skills.map((s, j) => (
                    <span key={j} style={{ padding:'3px 8px', borderRadius:'6px', fontSize:'10px', fontWeight:600, background:`${m.gradient[0]}14`, border:`1px solid ${m.gradient[0]}28`, color:'rgba(203,213,225,0.7)' }}>{s}</span>
                  ))}
                </div>
                <div style={{ overflow:'hidden', maxHeight: isOpen ? '60px' : '0', opacity: isOpen ? 1 : 0, transition:'all 0.35s ease' }}>
                  <div style={{ paddingTop:'10px', borderTop:'1px solid rgba(148,163,184,0.06)', display:'flex', gap:'8px' }}>
                    <button style={{ flex:1, padding:'7px', borderRadius:'8px', fontSize:'11px', fontWeight:600, background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.2)', color:'#60a5fa', cursor:'pointer' }}>LinkedIn →</button>
                    <button style={{ flex:1, padding:'7px', borderRadius:'8px', fontSize:'11px', fontWeight:600, background:'rgba(14,165,233,0.1)', border:'1px solid rgba(14,165,233,0.2)', color:'#38bdf8', cursor:'pointer' }}>Twitter →</button>
                  </div>
                </div>
                <div style={{ textAlign:'center', marginTop:'8px', color:'rgba(148,163,184,0.25)', fontSize:'10px' }}>{isOpen ? '▲ Collapse' : '▼ Expand'}</div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Team Culture */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Our Culture</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'12px' }}>
          {culture.map((c, i) => (
            <GlassCard key={i} accent={c.color} style={{ padding:'16px', textAlign:'center' }}>
              <div style={{ fontSize:'22px', marginBottom:'6px' }}>{c.icon}</div>
              <h4 style={{ color:c.color, fontWeight:700, fontSize:'12px', marginBottom:'4px' }}>{c.title}</h4>
              <p style={{ color:'rgba(148,163,184,0.5)', fontSize:'10.5px', lineHeight:1.5, margin:0 }}>{c.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Team Stats */}
      <div className="anim" style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'12px' }}>
        {teamStats.map((s, i) => (
          <GlassCard key={i} accent='#10b981' style={{ padding:'16px', textAlign:'center' }}>
            <div style={{ color:'#f1f5f9', fontSize:'20px', fontWeight:900 }}>{s.val}</div>
            <div style={{ color:'rgba(148,163,184,0.45)', fontSize:'10px', marginTop:'2px' }}>{s.label}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// SECTION 5: HISTORY
// ============================================================
const HISTORY = [
  { year:'2010', title:'The Founding Vision', milestone:'Company Founded', color:'#3b82f6', stats:'3 Founders • $50K Seed • 1 Office', desc:'EventSphere was born in a Palo Alto garage with 3 co-founders — Alexander Chen, Lisa Wang, and Raj Patel — and one bold dream. Armed with $50K from personal savings and an unwavering belief that events could be smarter, they built the first prototype in 6 months.', icon:'💡' },
  { year:'2013', title:'First Major Breakthrough', milestone:'Series A Funded', color:'#8b5cf6', stats:'$5M Raised • 10 Countries • 100 Clients', desc:'Secured $5M Series A from Sequoia Capital and Andreessen Horowitz. Launched the first enterprise event management platform serving 100+ corporate clients including Microsoft, BMW, and Samsung across 10 countries. Team grew from 3 to 45.', icon:'💰' },
  { year:'2016', title:'Global Expansion', milestone:'International Offices', color:'#10b981', stats:'1M Users • 3 Offices • 500 Clients', desc:'Opened offices in London, Dubai, and Singapore. Partnership with Fortune 500 companies. Platform reached 1 million active users. Launched hybrid event technology — first in industry. Recognized by Deloitte as Fast 500 #12.', icon:'🌍' },
  { year:'2019', title:'AI Integration Era', milestone:'AI-Powered Platform', color:'#f43f5e', stats:'$50M Series C • 94% Match Accuracy • 30 Countries', desc:'Pioneered AI-powered event matching with 94% accuracy. Raised $50M Series C from Tiger Global and SoftBank. Named Most Innovative Company by TechCrunch and Fast Company. Launched predictive analytics engine and blockchain ticketing.', icon:'🧠' },
  { year:'2022', title:'Virtual Revolution', milestone:'Hybrid Platform Launch', color:'#f59e0b', stats:'250K+ Concurrent • 75 Countries • $150M Revenue', desc:'Launched hybrid event infrastructure serving 250K+ attendees simultaneously during the pandemic pivot. Expanded to 75 countries. Revenue crossed $150M. IPO preparation begins. Acquired 3 competitors including EventBrite Pro.', icon:'🚀' },
  { year:'2024', title:'Industry Leadership', milestone:'#1 Global Platform', color:'#0ea5e9', stats:'75+ Countries • 250K Visitors • Market Leader', desc:"EventSphere becomes the world's undisputed #1 event management ecosystem. 1,800+ exhibitors, 250K+ annual visitors, presence in 75+ countries. Valued at $200M+. Pre-IPO readiness. 50+ international awards. The story continues...", icon:'👑' },
];

const HistorySection = ({ isActive }) => {
  const ref = useRef();
  const [activeYear, setActiveYear] = useState(null);
  useEffect(() => {
    if (!isActive || !ref.current) return;
    gsap.fromTo(ref.current.querySelectorAll('.anim'),
      { y:30, opacity:0 }, { y:0, opacity:1, duration:0.6, stagger:0.08, ease:'power3.out' });
  }, [isActive]);

  const legacyStats = [
    { val:'14', suffix:' yrs', label:'Years of Excellence', color:'#f43f5e' },
    { val:'$200', suffix:'M+', label:'Total Funding', color:'#8b5cf6' },
    { val:'50', suffix:'+', label:'Industry Awards', color:'#f59e0b' },
    { val:'500', suffix:'+', label:'Enterprise Clients', color:'#10b981' },
    { val:'3', suffix:'', label:'Acquisitions', color:'#3b82f6' },
    { val:'75', suffix:'+', label:'Countries Served', color:'#0ea5e9' },
  ];

  return (
    <div ref={ref} style={{ display:'flex', flexDirection:'column', gap:'20px' }}>
      {/* Hero */}
      <div className="anim">
        <GlassCard accent='#f43f5e' hoverable={false} style={{ padding:'40px 44px', position:'relative' }}>
          <div style={{ position:'absolute', bottom:'-80px', left:'-60px', width:'280px', height:'280px', borderRadius:'50%', background:'radial-gradient(circle, rgba(244,63,94,0.18) 0%, transparent 70%)', pointerEvents:'none' }} />
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'100px', background:'rgba(244,63,94,0.12)', border:'1px solid rgba(244,63,94,0.25)', marginBottom:'16px' }}>
              <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#fb7185', boxShadow:'0 0 6px #fb7185' }} />
              <span style={{ color:'#fb7185', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase' }}>Our Journey</span>
            </div>
            <h2 style={{ fontSize:'clamp(1.8rem, 3.5vw, 2.8rem)', fontWeight:900, color:'#fff', lineHeight:1.15, marginBottom:'14px' }}>
              14 Years of{' '}
              <span style={{ background:'linear-gradient(135deg, #fb7185, #f43f5e)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Building the Future</span>
            </h2>
            <p style={{ color:'rgba(203,213,225,0.65)', fontSize:'clamp(0.85rem, 1.2vw, 1rem)', lineHeight:1.8, maxWidth:'560px', margin:0 }}>
              From a Palo Alto garage to global industry leader — every chapter defined by bold decisions, relentless innovation, and unwavering commitment to transforming how the world connects.
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Timeline */}
      <div className="anim" style={{ position:'relative' }}>
        <div style={{ position:'absolute', left:'24px', top:0, bottom:0, width:'1px', background:'linear-gradient(180deg, transparent, rgba(148,163,184,0.15), transparent)' }} />
        <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
          {HISTORY.map((h, i) => {
            const isOpen = activeYear === i;
            return (
              <div key={i} style={{ position:'relative', paddingLeft:'60px' }}>
                <button onClick={() => setActiveYear(isOpen ? null : i)} style={{
                  position:'absolute', left:'10px', top:'20px',
                  width:'28px', height:'28px', borderRadius:'50%',
                  background: isOpen ? h.color : 'rgba(15,23,42,0.9)',
                  border: `2px solid ${isOpen ? h.color : 'rgba(148,163,184,0.15)'}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'14px', cursor:'pointer',
                  transform: isOpen ? 'scale(1.15)' : 'scale(1)',
                  transition:'all 0.3s ease',
                  boxShadow: isOpen ? `0 0 16px ${h.color}55` : 'none',
                  zIndex:10,
                  color: isOpen ? '#fff' : h.color,
                }}>
                  {isOpen ? '✕' : h.icon}
                </button>
                <GlassCard accent={h.color} onClick={() => setActiveYear(isOpen ? null : i)}
                  style={{ cursor:'pointer', border: isOpen ? `1px solid ${h.color}40` : undefined, boxShadow: isOpen ? `0 0 24px ${h.color}18` : undefined }}>
                  <div style={{ padding:'16px 20px' }}>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'8px' }}>
                      <div style={{ display:'flex', alignItems:'baseline', gap:'8px' }}>
                        <span style={{ fontSize:'18px', fontWeight:900, color:h.color, fontFamily:'monospace' }}>{h.year}</span>
                        <span style={{ color:'rgba(148,163,184,0.35)', fontSize:'10px' }}>{h.milestone}</span>
                      </div>
                      <span style={{ padding:'2px 10px', borderRadius:'6px', fontSize:'10px', background:`${h.color}10`, border:`1px solid ${h.color}25`, color:'rgba(203,213,225,0.5)' }}>{h.stats}</span>
                    </div>
                    <h3 style={{ color:'#f1f5f9', fontWeight:700, fontSize:'14px', margin:'4px 0 0' }}>{h.title}</h3>

                    <div style={{ overflow:'hidden', maxHeight: isOpen ? '140px' : '0', opacity: isOpen ? 1 : 0, transition:'all 0.35s ease', marginTop: isOpen ? '10px' : 0 }}>
                      <p style={{ color:'rgba(148,163,184,0.6)', fontSize:'12px', lineHeight:1.7, margin:0, paddingTop:'10px', borderTop:'1px solid rgba(148,163,184,0.06)' }}>{h.desc}</p>
                    </div>
                    {!isOpen && (
                      <p style={{ color:'rgba(148,163,184,0.3)', fontSize:'11px', marginTop:'6px', margin:'6px 0 0' }}>
                        {h.desc.slice(0, 80)}... <span style={{ color:'rgba(148,163,184,0.45)' }}>▼ read more</span>
                      </p>
                    )}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legacy Stats */}
      <div className="anim">
        <p style={{ color:'rgba(148,163,184,0.4)', fontSize:'10px', fontFamily:'monospace', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>Legacy Numbers</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:'10px' }}>
          {legacyStats.map((s, i) => (
            <GlassCard key={i} accent={s.color} style={{ padding:'14px', textAlign:'center' }}>
              <div style={{ color:'#f1f5f9', fontSize:'18px', fontWeight:900 }}>{s.val}<span style={{ color:s.color }}>{s.suffix}</span></div>
              <div style={{ color:'rgba(148,163,184,0.4)', fontSize:'9px', marginTop:'2px' }}>{s.label}</div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Closing Quote */}
      <div className="anim">
        <GlassCard accent='#f43f5e' hoverable={false} style={{ padding:'28px 32px', textAlign:'center' }}>
          <p style={{ color:'rgba(226,232,240,0.75)', fontSize:'clamp(0.85rem, 1.3vw, 1rem)', fontStyle:'italic', fontWeight:300, lineHeight:1.8, margin:0 }}>
            "The best chapters of our story haven{"'"}t been written yet. Every milestone is a stepping stone, every award is motivation, and every client success is proof that the future belongs to those who build it."
          </p>
          <p style={{ color:'rgba(148,163,184,0.35)', fontSize:'11px', marginTop:'10px' }}>— The EventSphere Team, 2024</p>
        </GlassCard>
      </div>
    </div>
  );
};

// ============================================================
// MAIN ABOUT PAGE
// ============================================================
export default function AboutPage({ isActive = true }) {
  const [activeTab, setActiveTab] = useState('intro');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const trackRef = useRef(null);
  const prevIndexRef = useRef(0);

  const tabIds = SECTIONS.map(s => s.id);
  const currentIndex = tabIds.indexOf(activeTab);
  const currentAccent = SECTIONS[currentIndex]?.accent || '#3b82f6';
  const currentParticleColor = SECTIONS[currentIndex]?.particleColor || '99,179,237';

  // ── GSAP horizontal slide on tab change ──
  useEffect(() => {
    if (!trackRef.current) return;

    setIsTransitioning(true);
    const direction = currentIndex > prevIndexRef.current ? 1 : -1;
    const offsetPercent = currentIndex * (100 / tabIds.length);

    gsap.to(trackRef.current, {
      x: `-${offsetPercent}%`,
      duration: 0.85,
      ease: 'power3.inOut',
    });

    const panels = trackRef.current.children;
    const incomingPanel = panels[currentIndex];
    const outgoingPanel = panels[prevIndexRef.current];

    if (incomingPanel) {
      gsap.fromTo(incomingPanel,
        { x: `${direction * 50}%`, opacity: 0, scale: 0.95 },
        { x: '0%', opacity: 1, scale: 1, duration: 0.85, ease: 'power3.inOut' }
      );
    }

    if (outgoingPanel && prevIndexRef.current !== currentIndex) {
      gsap.to(outgoingPanel, {
        x: `${-direction * 50}%`, opacity: 0, scale: 0.95,
        duration: 0.85, ease: 'power3.inOut',
      });
    }

    prevIndexRef.current = currentIndex;
    setTimeout(() => setIsTransitioning(false), 900);
  }, [activeTab, currentIndex]);

  // ── Mouse parallax ──
  useEffect(() => {
    const fn = (e) => setMouse({ x: (e.clientX / window.innerWidth - 0.5) * 10, y: (e.clientY / window.innerHeight - 0.5) * 10 });
    window.addEventListener('mousemove', fn);
    return () => window.removeEventListener('mousemove', fn);
  }, []);

  const sectionComponents = {
    intro: <IntroSection isActive={isActive} />,
    mission: <MissionSection isActive={isActive} />,
    vision: <VisionSection isActive={isActive} />,
    team: <TeamSection isActive={isActive} />,
    history: <HistorySection isActive={isActive} />,
  };

  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      overflow: 'hidden',
      background: '#020817',
    }}>
      {/* ── Particle canvas ── */}
      <div style={{ position:'fixed', inset:0, zIndex:0, pointerEvents:'none' }}>
        <ParticleSystem isActive={isActive} color={currentParticleColor} />
      </div>

      {/* ── Background parallax blobs ── */}
      <div style={{ position:'fixed', inset:0, zIndex:0, pointerEvents:'none', overflow:'hidden' }}>
        <div style={{ position:'absolute', top:'-5%', left:'-5%', width:'450px', height:'450px', borderRadius:'50%', background:'radial-gradient(circle, rgba(30,64,175,0.15) 0%, transparent 65%)', transform:`translate(${mouse.x * 0.4}px, ${mouse.y * 0.4}px)`, transition:'transform 0.4s ease-out' }} />
        <div style={{ position:'absolute', bottom:'-5%', right:'-5%', width:'350px', height:'350px', borderRadius:'50%', background:`radial-gradient(circle, ${currentAccent}10 0%, transparent 65%)`, transform:`translate(${-mouse.x * 0.3}px, ${-mouse.y * 0.3}px)`, transition:'transform 0.4s ease-out' }} />
        <div style={{ position:'absolute', top:'35%', right:'15%', width:'250px', height:'250px', borderRadius:'50%', background:'radial-gradient(circle, rgba(71,85,105,0.08) 0%, transparent 65%)', transform:`translate(${mouse.x * 0.2}px, ${mouse.y * 0.2}px)`, transition:'transform 0.4s ease-out' }} />
        <div style={{ position:'absolute', inset:0, opacity:0.02, backgroundImage:'linear-gradient(rgba(148,163,184,1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,1) 1px, transparent 1px)', backgroundSize:'50px 50px' }} />
      </div>

      {/* ── Top Navigation Bar ── */}
      <div style={{ position:'relative', zIndex:100, background:'rgba(2,8,23,0.88)', backdropFilter:'blur(24px)', borderBottom:'1px solid rgba(148,163,184,0.06)' }}>
        <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'20px 24px 14px' }}>
          {/* Brand Row */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'14px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
              <div style={{ width:'32px', height:'32px', borderRadius:'10px', background:'linear-gradient(135deg, #3b82f6, #06b6d4)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:'13px', fontWeight:900, boxShadow:'0 4px 12px rgba(59,130,246,0.3)' }}>ES</div>
              <div>
                <div style={{ color:'#f1f5f9', fontWeight:800, fontSize:'16px', lineHeight:1 }}>EventSphere</div>
                <div style={{ color:'rgba(148,163,184,0.4)', fontSize:'9px', fontFamily:'monospace', letterSpacing:'0.2em' }}>GLOBAL EVENT ECOSYSTEM</div>
              </div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'6px', padding:'4px 10px', borderRadius:'8px', background:'rgba(148,163,184,0.04)', border:'1px solid rgba(148,163,184,0.08)' }}>
              <div style={{ width:'4px', height:'4px', borderRadius:'50%', background: currentAccent, boxShadow:`0 0 4px ${currentAccent}` }} />
              <span style={{ color:'rgba(148,163,184,0.45)', fontSize:'9px', fontFamily:'monospace' }}>SECTION {currentIndex + 1} OF {tabIds.length}</span>
            </div>
          </div>

          {/* Nav Pills */}
          <div style={{
            display:'flex', gap:'4px', justifyContent:'center',
            padding:'4px',
            background:'rgba(10,16,35,0.7)',
            border:'1px solid rgba(148,163,184,0.06)',
            borderRadius:'12px',
          }}>
            {SECTIONS.map((sec, i) => {
              const active = activeTab === sec.id;
              return (
                <button key={sec.id} onClick={() => !isTransitioning && setActiveTab(sec.id)} style={{
                  padding:'8px 16px', borderRadius:'8px', border:'none',
                  fontSize:'12px', fontWeight: active ? 700 : 500, cursor: isTransitioning ? 'wait' : 'pointer',
                  transition:'all 0.3s ease',
                  background: active ? `${sec.accent}20` : 'transparent',
                  color: active ? sec.accent : 'rgba(148,163,184,0.4)',
                  boxShadow: active ? `0 0 12px ${sec.accent}18` : 'none',
                  position:'relative', overflow:'hidden',
                }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.background=`${sec.accent}08`; e.currentTarget.style.color=`${sec.accent}88`; } }}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='rgba(148,163,184,0.4)'; } }}
                >
                  {active && <div style={{ position:'absolute', bottom:0, left:'10%', right:'10%', height:'2px', borderRadius:'2px', background:sec.accent, boxShadow:`0 0 6px ${sec.accent}` }} />}
                  {sec.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Section Progress Bar ── */}
      <div style={{ position:'relative', zIndex:100, height:'2px', background:'rgba(148,163,184,0.04)' }}>
        <div style={{ height:'100%', background:`linear-gradient(90deg, ${currentAccent}, ${currentAccent}88)`, width:`${((currentIndex + 1) / tabIds.length) * 100}%`, transition:'width 0.85s cubic-bezier(0.4,0,0.2,1)', boxShadow:`0 0 6px ${currentAccent}44` }} />
      </div>

      {/* ── HORIZONTAL SLIDE CONTENT ── */}
      <div style={{ position:'relative', zIndex:10, height:'calc(100vh - 130px)', overflow:'hidden' }}>
        <div ref={trackRef} style={{ display:'flex', width:`${tabIds.length * 100}%`, height:'100%', position:'relative' }}>
          {tabIds.map((id, i) => (
            <div key={id} style={{ width:`${100 / tabIds.length}%`, height:'100%', flexShrink:0, display:'flex', alignItems:'flex-start', justifyContent:'center', padding:'16px 24px', overflowY:'auto', overflowX:'hidden', opacity: id === activeTab ? 1 : 0, scrollbarWidth:'thin', scrollbarColor:`${SECTIONS[i].accent}30 rgba(15,23,42,0.3)` }}>
              <div style={{ maxWidth:'1100px', width:'100%', position:'relative' }}>
                {sectionComponents[id]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom Section Indicators ── */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, zIndex:100, background:'rgba(2,8,23,0.9)', backdropFilter:'blur(16px)', borderTop:'1px solid rgba(148,163,184,0.06)', padding:'12px 24px', display:'flex', alignItems:'center', justifyContent:'center', gap:'20px' }}>
        {/* Dot indicators */}
        <div style={{ display:'flex', gap:'8px', alignItems:'center' }}>
          {SECTIONS.map((sec, i) => (
            <button key={sec.id} onClick={() => !isTransitioning && setActiveTab(sec.id)} style={{
              width: i === currentIndex ? '24px' : '8px', height:'8px', borderRadius:'4px',
              background: i === currentIndex ? sec.accent : 'rgba(148,163,184,0.15)',
              transition:'all 0.4s ease', cursor:'pointer',
              boxShadow: i === currentIndex ? `0 0 8px ${sec.accent}44` : 'none',
            }} />
          ))}
        </div>

      {/* Arrow navigation */}
        <div style={{ display:'flex', gap:'6px' }}>
          <button onClick={() => { if (currentIndex > 0 && !isTransitioning) setActiveTab(tabIds[currentIndex - 1]); }} style={{
            padding:'6px 12px', borderRadius:'8px', border:'1px solid rgba(148,163,184,0.08)',
            background:'rgba(15,23,42,0.6)', color: currentIndex > 0 ? 'rgba(148,163,184,0.5)' : 'rgba(148,163,184,0.2)',
            fontSize:'12px', cursor: currentIndex > 0 && !isTransitioning ? 'pointer' : 'default',
            transition:'all 0.2s',
          }} onMouseEnter={e => { if (currentIndex > 0) e.currentTarget.style.borderColor='rgba(148,163,184,0.15)'; }} onMouseLeave={e => e.currentTarget.style.borderColor='rgba(148,163,184,0.08)'}>
            {'\u2190'} Prev
          </button>
          <button onClick={() => { if (currentIndex < tabIds.length - 1 && !isTransitioning) setActiveTab(tabIds[currentIndex + 1]); }} style={{
            padding:'6px 12px', borderRadius:'8px', border:`1px solid ${currentAccent}15`,
            background:`${currentAccent}08`, color: currentIndex < tabIds.length - 1 ? currentAccent : 'rgba(148,163,184,0.2)',
            fontSize:'12px', fontWeight:600, cursor: currentIndex < tabIds.length - 1 && !isTransitioning ? 'pointer' : 'default',
            transition:'all 0.2s',
          }}>
            Next {'\u2192'}
          </button>
        </div>

        <div style={{ color:'rgba(148,163,184,0.2)', fontSize:'9px', fontFamily:'monospace' }}>© 2024 EventSphere Global Inc.</div>
      </div>
    </div>
  );
}