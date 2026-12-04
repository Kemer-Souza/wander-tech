'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import Lenis from 'lenis';
import { setSmoothScroll } from '../lib/smooth-scroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function HomeEffects({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let mounted = true;
    const cleanups: (() => void)[] = [];
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis({
        duration: 1.45,
        easing: (progress) => Math.min(1, 1.001 - Math.pow(2, -10 * progress)),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        autoRaf: false,
      });
      setSmoothScroll(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      root.classList.add('gsap-motion');
      const context = gsap.context(() => {
        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .fromTo(
            '.hero .wi',
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.1,
              stagger: 0.045,
              clearProps: 'transform,opacity,visibility',
            },
          )
          .fromTo(
            '.hero [data-in]',
            { y: 12, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.1,
              clearProps: 'transform,opacity,visibility',
            },
            0.35,
          );
        gsap.to('.hero-copy', {
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
        root
          .querySelectorAll<HTMLElement>('[data-reveal]:not([data-card])')
          .forEach((element) => {
            gsap.fromTo(
              element,
              { y: 28, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility',
                scrollTrigger: {
                  trigger: element,
                  start: 'top 92%',
                  once: true,
                },
              },
            );
          });
        root.querySelectorAll<HTMLElement>('#construimos [data-card]').forEach((card) => {
          gsap.fromTo(
            card,
            { rotationY: -75, transformPerspective: 1200, autoAlpha: 0 },
            {
              rotationY: 0,
              autoAlpha: 1,
              duration: 0.95,
              ease: 'power3.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: { trigger: card, start: 'top 92%', once: true },
            },
          );
        });
        const cards = [...root.querySelectorAll<HTMLElement>('[data-pcard]')];
        cards.slice(1).forEach((card, index) => {
          const previous = cards[index];
          const trigger = {
            trigger: card,
            start: 'top 70%',
            end: 'top 15%',
            scrub: true,
          };
          gsap.to(previous, {
            scale: 0.965,
            ease: 'none',
            scrollTrigger: trigger,
          });
          gsap.to(previous.querySelector('.pcard-shade'), {
            opacity: 0.22,
            ease: 'none',
            scrollTrigger: trigger,
          });
        });
      }, root);
      return () => {
        context.revert();
        gsap.ticker.remove(tick);
        setSmoothScroll(null);
        lenis.destroy();
        root.classList.remove('gsap-motion');
      };
    });

    import('../lib/effects/engraving.js')
      .then(({ mountEngraving }) => {
        if (!mounted) return;
        root
          .querySelectorAll<HTMLElement>('[data-gravura], [data-roma]')
          .forEach((surface) => {
            const canvas = surface.querySelector('canvas');
            if (!canvas) return;
            const process = surface.hasAttribute('data-roma');
            const src = process ? '/img/roma.webp' : surface.dataset.gravura!;
            const focus = process
              ? [0.34, 0.64]
              : (surface.dataset.focus ?? '0.5,0.5').split(',').map(Number);
            cleanups.push(
              mountEngraving(canvas, {
                src,
                mode: 'dark',
                focus,
                zoom: process ? 1.3 : 1,
                pointer: surface,
                onFail: () => {
                  surface.style.background =
                    'url(' +
                    src +
                    ') ' +
                    focus[0] * 100 +
                    '% ' +
                    focus[1] * 100 +
                    '% / cover';
                },
              }),
            );
          });
      })
      .catch((error) =>
        console.error('Não foi possível iniciar a gravura.', error),
      );

    import('../lib/effects/footer-art.js')
      .then(({ mountFooterArt }) => {
        if (!mounted) return;
        const surface = root.querySelector<HTMLElement>('[data-footer-art]');
        const wordmark = root.querySelector<HTMLElement>('[data-wordmark]');
        if (surface && wordmark)
          cleanups.push(mountFooterArt(surface, wordmark));
      })
      .catch((error) =>
        console.error('Não foi possível iniciar a arte do rodapé.', error),
      );

    root.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      const animate = () => {
        const button = card.querySelector<HTMLElement>('.lp-btn');
        const cursor = card.querySelector<HTMLElement>('.cursor');
        const preview = card.querySelector<HTMLElement>('.win');
        if (button && cursor && preview) {
          const bounds = preview.getBoundingClientRect();
          const target = button.getBoundingClientRect();
          cursor.style.setProperty('--cx0', bounds.width * 0.92 + 'px');
          cursor.style.setProperty('--cy0', bounds.height * 0.95 + 'px');
          cursor.style.setProperty(
            '--cx',
            target.left - bounds.left + target.width - 12 + 'px',
          );
          cursor.style.setProperty(
            '--cy',
            target.top - bounds.top + target.height * 0.5 + 'px',
          );
        }
        card.classList.remove('is-live');
        void card.offsetWidth;
        card.classList.add('is-live');
      };
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            timer = setTimeout(animate, 500);
          }
        },
        { threshold: 0.6 },
      );
      observer.observe(card);
      card.addEventListener('mouseenter', animate);
      cleanups.push(() => {
        observer.disconnect();
        clearTimeout(timer);
        card.removeEventListener('mouseenter', animate);
      });
    });
    const refresh = () => {
      if (mounted) ScrollTrigger.refresh();
    };
    document.fonts.ready.then(refresh);
    window.addEventListener('load', refresh, { once: true });
    return () => {
      mounted = false;
      media.revert();
      window.removeEventListener('load', refresh);
      cleanups.reverse().forEach((cleanup) => cleanup());
    };
  }, []);
  return <div ref={rootRef}>{children}</div>;
}
