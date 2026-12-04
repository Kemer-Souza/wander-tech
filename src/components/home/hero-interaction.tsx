'use client';

import { useEffect, useRef } from 'react';

export function HeroInteraction() {
  const overlay = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = overlay.current;
    const hero = element?.closest<HTMLElement>('.hero');
    if (!element || !hero) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const bounds = element.getBoundingClientRect();
      element.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
      element.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
      element.classList.add('is-active');
    };
    const leave = () => element.classList.remove('is-active');
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', leave);
    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return <div className="hero-interaction" ref={overlay} aria-hidden="true" />;
}
