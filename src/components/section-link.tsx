'use client';

import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { getSmoothScroll } from '../lib/smooth-scroll';

type SectionLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'onClick'
> & {
  href: `#${string}`;
  onNavigate?: () => void;
};

export function SectionLink({
  href,
  onNavigate,
  children,
  ...props
}: SectionLinkProps) {
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (event.currentTarget.target && event.currentTarget.target !== '_self')
    )
      return;
    const section = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!section) return;
    event.preventDefault();

    // Release the mobile menu's scroll lock and inert background before scrolling.
    if (onNavigate) flushSync(onNavigate);
    if (window.location.hash !== href) window.history.pushState(null, '', href);
    if (!section.hasAttribute('tabindex')) section.tabIndex = -1;
    section.focus({ preventScroll: true });
    const lenis = getSmoothScroll();
    const header = document.querySelector<HTMLElement>('.nav[data-ui-nav]');
    const headerHeight = header?.getBoundingClientRect().height ?? 0;
    const sectionPadding = parseFloat(getComputedStyle(section).paddingTop) || 0;
    const destination = href === '#top'
      ? 0
      : Math.max(0, section.getBoundingClientRect().top + window.scrollY + sectionPadding - headerHeight);

    // Use an absolute position so the header is accounted for exactly once.
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(destination, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: destination,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }

  return (
    <a {...props} href={href} onClick={navigate}>
      {children}
    </a>
  );
}
