'use client';

import { RollingText } from '../rolling-text';

import Link from 'next/link';
import { useState, type CSSProperties } from 'react';

export function Process() {
  const [active, setActive] = useState('home');
  return (
    <section
      className="section build"
      id="processo"
      aria-labelledby="build-title"
      data-ui-process=""
    >
      <div className="container" data-ui-process="">
        <header
          className="section-head section-head--split"
          data-reveal="grupo"
          data-ui-process=""
        >
          <div className="head-main" data-ui-process="">
            <span className="pill" data-ui-process="">
              <RollingText>Nosso processo</RollingText>
            </span>
            <h2 className="t-section" id="build-title" data-ui-process="">
              Boas ideias merecem uma boa execução.
            </h2>
          </div>
          <div className="head-aside" data-ui-process="">
            <p className="t-body" data-ui-process="">
              Entendemos o seu negócio, desenhamos a experiência e desenvolvemos
              cada interação. Você acompanha de perto um processo pensado para
              transformar sua ideia em presença digital.
            </p>
          </div>
        </header>
        <div className="build-grid" data-build="" data-ui-process="">
          <div className="build-proof" data-reveal="grupo" data-ui-process="">
            <ul className="stats" data-ui-process="">
              <li className="stat" data-ui-process="">
                <button
                  className="stat-trigger"
                  type="button"
                  onMouseEnter={() => setActive('home')}
                  onFocus={() => setActive('home')}
                  onClick={() => setActive('home')}
                >
                  <strong data-count="Estratégia" data-ui-process="">
                    Estratégia
                  </strong>
                  <span data-ui-process="">
                    Entendemos o seu negócio e definimos a direção.
                  </span>
                </button>
              </li>
              <li className="stat" data-ui-process="">
                <button
                  className="stat-trigger"
                  type="button"
                  onMouseEnter={() => setActive('home')}
                  onFocus={() => setActive('home')}
                  onClick={() => setActive('home')}
                >
                  <strong data-count="Design" data-ui-process="">
                    Design
                  </strong>
                  <span data-ui-process="">
                    Damos forma à sua identidade e à experiência.
                  </span>
                </button>
              </li>
              <li className="stat" data-ui-process="">
                <button
                  className="stat-trigger"
                  type="button"
                  onMouseEnter={() => setActive('aulas')}
                  onFocus={() => setActive('aulas')}
                  onClick={() => setActive('aulas')}
                >
                  <strong data-count="Código" data-ui-process="">
                    Código
                  </strong>
                  <span data-ui-process="">
                    Transformamos o design em uma experiência real.
                  </span>
                </button>
              </li>
            </ul>
            <Link
              href="/orcamento"
              className="btn btn--md btn--primary"
              data-ui-process="true"
              data-ui-button=""
            >
              <span className="btn-label" data-ui-button="">
                <RollingText>Solicitar um orçamento</RollingText>
              </span>
            </Link>
          </div>
          <div
            className="build-stage"
            data-reveal="media"
            data-roma=""
            data-ui-process=""
          >
            <canvas aria-hidden="true" data-zoom="" data-ui-process=""></canvas>
            <div
              className="build-screen"
              data-no-lens=""
              data-tela=""
              data-ui-process=""
            >
              <img
                className={active === 'home' ? 'is-on' : ''}
                data-shot="home"
                src="/img/wander-studio.svg"
                sizes="(max-width: 900px) 110vw, 990px"
                alt="Conceito de interface da Wander Tech: estratégia, design e desenvolvimento"
                width="2912"
                height="1520"
                loading="lazy"
                decoding="async"
                data-ui-process=""
              />
              <img
                className={active === 'aulas' ? 'is-on' : ''}
                data-shot="aulas"
                src="/img/wander-workflow.svg"
                sizes="(max-width: 900px) 110vw, 990px"
                alt="Fluxo ilustrativo do processo da Wander Tech"
                width="2912"
                height="1520"
                loading="lazy"
                decoding="async"
                data-ui-process=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
