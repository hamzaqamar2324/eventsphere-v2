import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const features = [
  { num: '01', label: 'DISCOVER', desc: 'Browse upcoming expos, exhibitions, and trade shows across industries.' },
  { num: '02', label: 'CONNECT', desc: 'Meet exhibitors, discover innovative companies, and build connections.' },
  { num: '03', label: 'EXPLORE', desc: 'Navigate interactive floor plans, event schedules, and speaker sessions.' },
  { num: '04', label: 'JOIN', desc: 'Register as an attendee or become an exhibitor to participate.' },
];

export default function StartSection({ isActive, user = null }) {
  const containerRef = useRef(null);
  const leftContentRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Agar page active nahi hai to return kar jao
    if (!isActive) return;

    const ctx = gsap.context(() => {
      // Ek master timeline banate hain
      const tl = gsap.timeline();

      // Step 1: Pehle Left side ki har cheez ko (Heading, buttons) ek ek karke show karo
      tl.fromTo(leftContentRef.current.children, 
        { opacity: 0, y: 40 }, 
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: "power3.out" 
        }
      )
      
      // Step 2: 0.8 second ka gap do, phir Heading ko side pe move karo aur shrink karo
      .to(leftContentRef.current, {
        scale: 0.85,        // Thoda aur chota karenge
        x: "-5%",           // Thoda aur left shift
        opacity: 0.5,       // Aur bhi dim karenge
        duration: 1.2,
        ease: "power3.inOut"
      }, "+=0.8") 
      
      // Step 3: Boxes ko andar lao (overlap animation)
      .fromTo(cardsRef.current, 
        { opacity: 0, x: 80 }, 
        { 
          opacity: 1, 
          x: 0, 
          duration: 1, 
          stagger: 0.15,
          ease: "power3.out" 
        }, 
        "-=1"
      );

    }, containerRef);

    // Cleanup function
    return () => ctx.revert();
  }, [isActive]);

  return (
    <section ref={containerRef} className="relative w-full h-full flex items-center px-8 md:px-16 lg:px-20 xl:px-32 overflow-hidden">
      
      {/* Background Gradient overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#030712] via-[#030712]/80 to-transparent pointer-events-none" />

      {/* Main Grid Wrapper */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* ========== LEFT SIDE: Heading & Text ========== */}
        <div ref={leftContentRef} className="lg:col-span-6 flex flex-col space-y-8 origin-left">
          
          {/* Badge */}
          <div className="flex items-center gap-4">
            <span className="w-10 h-[1px] bg-[#D4AF37]"></span>
            <span className="text-[#D4AF37] font-sans tracking-[0.3em] text-xs font-bold uppercase">
              Welcome to EventSphere
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-white leading-[1.1] tracking-tight text-5xl md:text-6xl lg:text-7xl">
            <span className="block">The Future of</span>
            <span className="block">Expo & Trade Show</span>
            <span className="block text-[#D4AF37] italic mt-2">Management</span>
          </h1>

          {/* Description */}
          <p className="max-w-md text-base md:text-lg text-white/60 font-light leading-relaxed">
            Discover world-class exhibitions, connect with exhibitors, explore interactive floor plans, and manage your entire event experience.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-[#D4AF37] hover:bg-white text-black transition-colors duration-300 font-bold tracking-widest text-xs uppercase shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              Explore Expos
            </button>
            <button className="px-8 py-4 border border-white/20 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-colors duration-300 font-bold tracking-widest text-xs uppercase backdrop-blur-sm">
              {user ? 'Go to Dashboard' : 'Register Now'}
            </button>
          </div>
        </div>

        {/* ========== RIGHT SIDE: Feature Boxes ========== */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
          {features.map((feature, i) => (
            <div 
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="group relative p-8 bg-[#ffffff05] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/50 hover:bg-[#ffffff0a] transition-all duration-500 rounded-lg overflow-hidden opacity-0"
            >
              <div className="flex flex-col gap-3 relative z-10">
                <span className="text-3xl font-serif italic text-white/20 group-hover:text-[#D4AF37]/60 transition-colors duration-500">
                  {feature.num}
                </span>
                <h3 className="text-white group-hover:text-[#D4AF37] transition-colors duration-300 font-bold tracking-[0.2em] text-xs uppercase mt-2">
                  {feature.label}
                </h3>
                <p className="text-white/50 group-hover:text-white/80 transition-colors duration-300 text-sm leading-relaxed font-light">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}