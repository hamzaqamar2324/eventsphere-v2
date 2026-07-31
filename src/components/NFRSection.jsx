import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const categories = [
  { title: 'Performance', icon: '\u26A1', items: ['1-2s response time', 'Hundreds of concurrent users', 'Horizontal scalability', 'No performance degradation'], color: '#c8a84e' },
  { title: 'Security', icon: '\U0001F510', items: ['End-to-end encryption', 'Industry-standard auth', 'Role-based access control', 'Regular penetration testing'], color: '#8ab4f8' },
  { title: 'Compliance', icon: '\U0001F6E1', items: ['GDPR compliant', 'User consent management', 'Automated data backups', 'WCAG accessibility standards'], color: '#c8a84e' },
  { title: 'Quality', icon: '\u2726', items: ['99% uptime guarantee', 'Comprehensive test suite', 'Cross-browser compatible', 'Mobile responsive design'], color: '#8ab4f8' },
];

export default function NFRSection({ isActive, isTransitioning }) {
  const headingRef = useRef();
  const cardsRef = useRef([]);

  useEffect(() => {
    if (!isActive) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
      gsap.fromTo(cardsRef.current, { y: 40, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.12, delay: 0.3, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, [isActive]);

  return (
    <div className="relative w-full h-full flex items-center px-6 md:px-20">
      <div className="absolute inset-0 z-0 opacity-20"><img src="/images/modern-venue.jpg" alt="" className="w-full h-full object-cover" /></div>
      <div className="absolute inset-0 z-0 bg-expo-900/90" />
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-ice-400/60" /><span className="font-mono text-xs tracking-[0.3em] text-ice-400 uppercase">Non-Functional Requirements</span><div className="w-8 h-px bg-ice-400/60" />
          </div>
          <h2 ref={headingRef} className="font-cinzel text-4xl md:text-6xl font-bold leading-tight"><span className="text-white">Engineering </span><span className="text-ice-400">Excellence</span></h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <div key={i} ref={(el) => (cardsRef.current[i] = el)} className="group p-8 bg-glass-bg border border-glass-border rounded-sm hover:border-white/15 transition-all duration-500 cursor-default relative">
              <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-full" style={{background: `radial-gradient(circle at top right, ${c.color}10, transparent 70%)`}} />
              <div className="relative z-10">
                <div className="text-3xl mb-4">{c.icon}</div>
                <h3 className="font-cinzel text-lg tracking-[0.12em] text-white mb-4">{c.title}</h3>
                <ul className="space-y-3">
                  {c.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 text-xs text-white/40"><div className="w-1 h-1 rounded-full bg-white/20" />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
