'use client';

import { RollingText } from './rolling-text';

import { SectionLink } from './section-link';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Brand } from './brand';
import { getSmoothScroll } from '../lib/smooth-scroll';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const desktop = window.matchMedia('(min-width: 901px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      window.removeEventListener('scroll', update);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const lenis = getSmoothScroll();
    lenis?.stop();
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const background = [
      ...document.querySelectorAll<HTMLElement>('[data-menu-background]'),
    ].filter((element) => !element.inert);
    background.forEach((element) => {
      element.inert = true;
    });
    const links = [
      ...(menuRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []),
    ];
    links[0]?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        burgerRef.current?.focus();
      }
      if (event.key !== 'Tab') return;
      const first = burgerRef.current;
      const last = links.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', keydown);
    return () => {
      document.documentElement.style.overflow = overflow;
      lenis?.start();
      background.forEach((element) => {
        element.inert = false;
      });
      document.removeEventListener('keydown', keydown);
    };
  }, [open]);

  return (
    <>
      <header
        className={'nav' + (scrolled ? ' is-scrolled' : '')}
        data-ui-nav=""
      >
        <div className="container nav-row" data-ui-nav="">
          <SectionLink
            href="#top"
            className="nav-logo"
            aria-label="Wander Tech, início"
            data-ui-nav=""
          >
            <Brand />
          </SectionLink>
          <nav aria-label="Seções" className="nav-links" data-ui-nav="">
            <SectionLink href="#construimos" data-ui-nav="">
              <RollingText>O que construímos</RollingText>
            </SectionLink>
            <SectionLink href="#projetos" data-ui-nav="">
              <RollingText>Projetos</RollingText>
            </SectionLink>
            <SectionLink href="#processo" data-ui-nav="">
              <RollingText>Nosso processo</RollingText>
            </SectionLink>
          </nav>
          <div className="nav-cta" data-ui-nav="">
            <Link
              href="/orcamento"
              className="btn btn--md btn--primary"
              data-ui-button=""
            >
              <RollingText>Solicitar um orçamento</RollingText>
            </Link>
          </div>
          <button
            ref={burgerRef}
            className="nav-burger"
            type="button"
            aria-label={open ? 'Fechar o menu' : 'Abrir o menu'}
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen(!open)}
            data-ui-nav=""
          >
            <span data-ui-nav="" />
            <span data-ui-nav="" />
          </button>
        </div>
      </header>
      <div
        ref={menuRef}
        className={'nav-menu' + (open ? ' is-open' : '')}
        id="nav-menu"
        role="dialog"
        aria-modal={open || undefined}
        aria-label="Menu de navegação"
        aria-hidden={!open}
        inert={!open}
        data-ui-nav=""
      >
        <nav
          aria-label="Menu"
          className="container nav-menu-links"
          data-ui-nav=""
        >
          <Link href="/orcamento" onClick={() => setOpen(false)} data-ui-nav="">
            <RollingText>Solicitar um orçamento</RollingText>
          </Link>
          <SectionLink
            href="#processo"
            onNavigate={() => setOpen(false)}
            data-ui-nav=""
          >
            <RollingText>Nosso processo</RollingText>
          </SectionLink>
          <SectionLink
            href="#projetos"
            onNavigate={() => setOpen(false)}
            data-ui-nav=""
          >
            <RollingText>Projetos</RollingText>
          </SectionLink>
        </nav>
      </div>
    </>
  );
}
