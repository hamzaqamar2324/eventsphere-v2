import { useEffect, useRef } from "react";
import gsap from "gsap";

const sections = ["Home", "About","Events", "Speakers", "Gallery", "Blog", "FAQ", "Contact"];

export default function Navigation({ activeSection, navigateTo }) {
  const navRef = useRef(null);

  useEffect(() => {
    // نیویگیشن کے لیے ایک جدید اینیمیشن
    gsap.fromTo(navRef.current, 
      { x: 50, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
    );
  }, []);

  return (
    <>
      <style>{`
       
        .nav-indicator {
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>

      {/* TOP BRAND HEADER */}
      <header className="fixed top-6 left-6 right-6 z-[99999] flex items-center justify-between px-6 py-4 rounded-3xl custom-glass-nav shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border border-cyan-400/50 flex items-center justify-center rotate-45">
            <span className="text-cyan-400 font-bold -rotate-45">E</span>
          </div>
          <span className="text-white text-xs tracking-[0.3em] font-light">EVENTSPHERE</span>
        </div>
      </header>

      {/* NEW CYBER-NAVIGATION */}
      <nav ref={navRef} className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-2 p-4">
        {sections.map((section, index) => (
          <button
            key={index}
            onClick={() => navigateTo(index)}
            className="group flex items-center gap-6 py-2 px-2 transition-all"
          >
            {/* TEXT */}
            <span className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-300 ${
              activeSection === index ? "text-cyan-400 font-bold" : "text-white/20 group-hover:text-white/60"
            }`}>
              {section}
            </span>

            {/* DYNAMIC SHAPE */}
            <div className={`relative w-2 h-8 rounded-full transition-all duration-500 ${
              activeSection === index ? "bg-cyan-400 shadow-[0_0_15px_#22d3ee]" : "bg-white/10 group-hover:bg-white/30"
            }`}>
              {activeSection === index && (
                <div className="absolute inset-0 bg-cyan-400 animate-ping rounded-full opacity-50" />
              )}
            </div>
          </button>
        ))}
      </nav>

      {/* FOOTER GUIDE */}
      <div className="fixed bottom-8 w-full text-center">
        <span className="text-[8px] tracking-[0.6em] text-cyan-500/40 uppercase font-mono italic">
          Interaction Sequence: {String(activeSection + 1).padStart(2, '0')} / 07
        </span>
      </div>
    </>
  );
}