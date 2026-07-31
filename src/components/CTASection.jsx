import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CTASection({ isActive, isTransitioning }) {
  const titleRef = useRef();
  const textRef = useRef();
  const btnRef = useRef();

  useEffect(() => {
    if (!isActive) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' });
      gsap.fromTo(textRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' });
      gsap.fromTo(btnRef.current, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: 0.6, ease: 'power3.out' });
    });
    return () => ctx.revert();
  }, [isActive]);

  return (
    <div className="relative w-full h-full flex items-center justify-center px-6">
      <div className="absolute inset-0 z-0">
        <img src="/images/venue-luxury.jpg" alt="" className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-expo-900/80" />
      </div>
      <div className="relative z-10 text-center max-w-3xl">
        <h2 ref={titleRef} className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-black leading-none mb-8">
          <span className="text-white">Ready to </span><span className="text-gold-400">Build</span><span className="text-white"> the Future?</span>
        </h2>
        <p ref={textRef} className="text-white/40 text-base md:text-lg leading-relaxed mb-12 max-w-xl mx-auto">
          Complete this eProject, send documentation with source code to the <span className="text-gold-400/80">eProjects Team</span>, and take the first step toward becoming an industry-ready IT professional.
        </p>
        <div ref={btnRef}>
          <button className="px-14 py-5 bg-gold-400 text-expo-900 font-cinzel text-lg tracking-[0.2em] hover:bg-gold-500 transition-all duration-300 rounded-sm hover:shadow-[0_0_40px_rgba(200,168,78,0.3)]">
            START EPROJECT
          </button>
        </div>
      </div>
    </div>
  );
}
