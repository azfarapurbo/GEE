import { useEffect, useState } from 'react';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const scrollHeight = doc.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / scrollHeight)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (progress <= 0.01) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-16 right-0 left-0 z-30 h-[2px] bg-white/5"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#4F46E5] via-[#06B6D4] to-[#F59E0B] transition-transform duration-75"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />
    </div>
  );
}
