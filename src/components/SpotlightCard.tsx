import { ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = containerRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
  };

  const Tag = as;

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLDivElement>}
      onPointerMove={handlePointerMove}
      className={`spotlight-card group/spot relative overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-0.5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="spotlight-glow pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
