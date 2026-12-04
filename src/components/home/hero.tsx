import { RollingText } from '../rolling-text';
import { SectionLink } from '../section-link';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { HeroInteraction } from './hero-interaction';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" data-ui-hero="">
      <div className="hero-art hero-tech" aria-hidden="true" data-ui-hero="">
        <div className="hero-tech-scene">
          <HeroInteraction />
          <svg
            className="hero-tech-connections"
            viewBox="0 0 1200 400"
            fill="none"
          >
            <defs>
              <linearGradient
                id="connection"
                x1="120"
                y1="200"
                x2="1080"
                y2="200"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#334155" stopOpacity="0" />
                <stop offset=".25" stopColor="#475569" />
                <stop offset=".5" stopColor="#3b82f6" />
                <stop offset=".75" stopColor="#475569" />
                <stop offset="1" stopColor="#334155" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M120 205h180l80 70h110m220 0h110l80-70h180M240 112h113l62 54h370l62-54h113"
              stroke="url(#connection)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <g fill="#72adff">
              <circle cx="320" cy="223" r="3" />
              <circle cx="880" cy="223" r="3" />
              <circle cx="415" cy="166" r="2" />
              <circle cx="785" cy="166" r="2" />
            </g>
          </svg>
          <img
            className="hero-tech-image hero-tech-core"
            src="/img/hero/tech-core.svg"
            width="720"
            height="480"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          <img
            className="hero-tech-image hero-tech-code"
            src="/img/hero/tech-code.svg"
            width="360"
            height="290"
            alt=""
            decoding="async"
          />
          <img
            className="hero-tech-image hero-tech-network"
            src="/img/hero/tech-network.svg"
            width="360"
            height="320"
            alt=""
            decoding="async"
          />
        </div>
      </div>
      <div className="container hero-copy" data-ui-hero="">
        <h1 className="t-hero hero-title" id="hero-title" data-ui-hero="">
          <span className="w" data-ui-hero="">
            <span
              className="wi"
              style={{ '--i': '0' } as CSSProperties}
              data-ui-hero=""
            >
              Sua
            </span>
          </span>{' '}
          <span className="w" data-ui-hero="">
            <span
              className="wi"
              style={{ '--i': '1' } as CSSProperties}
              data-ui-hero=""
            >
              marca
            </span>
          </span>{' '}
          <span className="w" data-ui-hero="">
            <span
              className="wi"
              style={{ '--i': '2' } as CSSProperties}
              data-ui-hero=""
            >
              merece
            </span>
          </span>
          <br className="hero-br" data-ui-hero="" />
          <span className="w" data-ui-hero="">
            <span
              className="wi"
              style={{ '--i': '3' } as CSSProperties}
              data-ui-hero=""
            >
              ir
            </span>
          </span>{' '}
          <span className="w" data-ui-hero="">
            <span
              className="wi hero-accent"
              style={{ '--i': '4' } as CSSProperties}
              data-ui-hero=""
            >
              além
            </span>
          </span>{' '}
          <span className="w" data-ui-hero="">
            <span
              className="wi hero-accent"
              style={{ '--i': '5' } as CSSProperties}
              data-ui-hero=""
            >
              do
            </span>
          </span>{' '}
          <span className="w" data-ui-hero="">
            <span
              className="wi hero-accent"
              style={{ '--i': '6' } as CSSProperties}
              data-ui-hero=""
            >
              comum.
            </span>
          </span>{' '}
        </h1>
        <p
          className="t-body hero-sub"
          data-in=""
          style={{ '--j': '0' } as CSSProperties}
          data-ui-hero=""
        >
          Design e tecnologia para transformar a primeira impressão em uma
          conexão de verdade.
        </p>
        <div
          className="hero-ctas"
          data-in=""
          style={{ '--j': '1' } as CSSProperties}
          data-ui-hero=""
        >
          <Link
            href="/orcamento"
            className="btn btn--md btn--primary"
            data-cta="hero"
            data-ui-hero="true"
            data-ui-button=""
          >
            <span className="btn-label" data-ui-button="">
              <RollingText>Solicitar um orçamento</RollingText>
            </span>
          </Link>
          <SectionLink
            href="#processo"
            className="btn btn--md btn--ghost"
            data-ui-hero="true"
            data-ui-button=""
          >
            <span className="btn-label" data-ui-button="">
              <RollingText>Nosso processo</RollingText>
            </span>
          </SectionLink>
        </div>
      </div>
    </section>
  );
}
