import { useEffect, useRef, useState, useCallback } from 'react';

export default function useCinematicScroll(sectionCount = 9) {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isAnimating = useRef(false);
  const touchStartY = useRef(0);
  const accumulatedDelta = useRef(0);
  const lastTime = useRef(0);

  const navigateTo = useCallback((index) => {
    if (isAnimating.current) return;
    const target = Math.max(0, Math.min(sectionCount - 1, index));
    if (target === activeSection) return;
    isAnimating.current = true;
    setIsTransitioning(true);
    setActiveSection(target);
    setTimeout(() => { isAnimating.current = false; setIsTransitioning(false); }, 1200);
  }, [activeSection, sectionCount]);

  useEffect(() => {
    const handleWheel = (e) => {
      // Current active page ke andar scrollable container ko check karein
      const scrollableContainer = document.querySelector('.custom-scroll');
      
      if (scrollableContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollableContainer;
        const isNotAtBottom = scrollTop + clientHeight < scrollHeight - 5;
        const isNotAtTop = scrollTop > 5;

        // Agar neechay scroll kar rahe hain aur content baki hai
        if (e.deltaY > 0 && isNotAtBottom) {
          e.stopPropagation();
          return; 
        }
        // Agar oopar scroll kar rahe hain aur content top par nahi gaya
        if (e.deltaY < 0 && isNotAtTop) {
          e.stopPropagation();
          return; 
        }
      }

      // Agar lamba content khatam ho gaya hai, tab cinematic navigation chalegi
      e.preventDefault();
      const now = Date.now();
      if (now - lastTime.current < 50) return;
      lastTime.current = now;
      accumulatedDelta.current += e.deltaY;
      const progress = Math.min(100, Math.abs(accumulatedDelta.current) / 2);
      setScrollProgress(progress);
      const threshold = 80;
      if (accumulatedDelta.current > threshold) { 
        navigateTo(activeSection + 1); 
        accumulatedDelta.current = 0; 
        setScrollProgress(0); 
      }
      else if (accumulatedDelta.current < -threshold) { 
        navigateTo(activeSection - 1); 
        accumulatedDelta.current = 0; 
        setScrollProgress(0); 
      }
    };

    const handleTouchStart = (e) => { touchStartY.current = e.touches[0].clientY; };
    
    const handleTouchMove = (e) => {
      const scrollableContainer = document.querySelector('.custom-scroll');
      if (scrollableContainer) {
        const { scrollTop, scrollHeight, clientHeight } = scrollableContainer;
        const delta = touchStartY.current - e.touches[0].clientY;
        
        if ((delta > 0 && scrollTop + clientHeight < scrollHeight - 5) || (delta < 0 && scrollTop > 5)) {
          return;
        }
      }

      e.preventDefault();
      const delta = touchStartY.current - e.touches[0].clientY;
      if (Math.abs(delta) > 60) { 
        if (delta > 0) navigateTo(activeSection + 1); 
        else navigateTo(activeSection - 1); 
        touchStartY.current = e.touches[0].clientY; 
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); navigateTo(activeSection + 1); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); navigateTo(activeSection - 1); }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => { 
      window.removeEventListener('wheel', handleWheel); 
      window.removeEventListener('touchstart', handleTouchStart); 
      window.removeEventListener('touchmove', handleTouchMove); 
      window.removeEventListener('keydown', handleKeyDown); 
    };
  }, [activeSection, navigateTo]);

  return { activeSection, scrollProgress, isTransitioning, navigateTo };
}