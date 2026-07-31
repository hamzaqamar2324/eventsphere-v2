import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const modules = [
  { title: 'Admin Dashboard', items: ['Create & manage expo events', 'Allocate booth spaces on floor plan', 'Approve/reject exhibitor applications', 'Real-time analytics & reporting', 'Schedule & session management'] },
  { title: 'Exhibitor Portal', items: ['Register with company details & docs', 'Select & reserve booth spaces', 'Update profiles, logos & descriptions', 'Communicate with organizers & exhibitors', 'Manage booth products & staff info'] },
  { title: 'Attendee Interface', items: ['Browse event schedules & floor plans', 'Search & filter exhibitors by category', 'Register for sessions & workshops', 'Chat & book appointments with exhibitors', 'Receive notifications & reminders'] },
];

export default function FeaturesSection({ isActive, isTransitioning }) {
  const headingRef = useRef();
  const cardsRef = useRef([]);

  useEffect(() => {
    if (!isActive) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' });
      gsap.fromTo(cardsRef.current, { y: 60, opacity: 0, rotateX: 10 }, { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.2, delay: 0.3, ease: 'power2.out' });
    });
    return () => ctx.revert();
  }, [isActive]);

  return (
    <div className="relative w-full h-full flex items-center px-6 md:px-20">
      <div className="absolute inset-0 z-0 opacity-15"><img src="/images/exhibition-booths.jpg" alt="" className="w-full h-full object-cover" /></div>
      <div className="absolute inset-0 z-0 bg-expo-900/92" />
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gold-400/60" /><span className="font-mono text-xs tracking-[0.3em] text-gold-400 uppercase">Core Modules</span><div className="w-8 h-px bg-gold-400/60" />
          </div>
          <h2 ref={headingRef} className="font-cinzel text-4xl md:text-6xl font-bold leading-tight"><span className="text-white">Functional </span><span className="text-gold-400">Pillars</span></h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          {modules.map((m, i) => (
            <div key={i} ref={(el) => (cardsRef.current[i] = el)} className="group p-8 bg-glass-bg border border-glass-border border-gold-400/30 rounded-sm shadow-[0_0_40px_rgba(200,168,78,0.06)] transition-all duration-700 hover:-translate-y-2">
              <h3 className="font-cinzel text-xl tracking-[0.12em] text-white mb-6 pb-4 border-b border-white/5">{m.title}</h3>
              <ul className="space-y-4">
                {m.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-white/50">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-400/60 flex-shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
