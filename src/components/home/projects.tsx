import Link from 'next/link';
import type { CSSProperties } from 'react';
import { projects } from '../../data/projects';

export function Projects() {
  const hasDemo = projects.some((p) => p.demo);
  return (
    <section
      className="section projetos"
      id="projetos"
      aria-labelledby="projetos-title"
      data-ui-projects=""
    >
      <div className="container" data-ui-projects="">
        <header
          className="section-head section-head--split"
          data-reveal="grupo"
          data-ui-projects=""
        >
          <div className="head-main" data-ui-projects="">
            <span className="pill" data-ui-projects="">
              Projetos
            </span>
            <h2 className="t-section" id="projetos-title" data-ui-projects="">
              O extraordinário está nos detalhes.
            </h2>
          </div>
          <div className="head-aside" data-ui-projects="">
            <p className="t-body" data-ui-projects="">
              {hasDemo
                ? 'Explore referências que traduzem a direção visual deste site. Projetos demonstrativos da referência, apresentados para inspirar o seu próximo projeto.'
                : 'Alguns dos trabalhos que a Wander Tech entregou.'}
            </p>
          </div>
        </header>
      </div>
      <ol className="stack" data-stack="" data-ui-projects="">
        {projects.map((p, i) => (
          <li
            key={p.name}
            className="pcard"
            style={{ '--i': String(i), '--tom': p.tone } as CSSProperties}
            data-pcard=""
            data-ui-projects=""
          >
            <div className="pcard-head" data-ui-projects="">
              <span className="chip" data-ui-projects="">
                <img
                  className="chip-mark"
                  src={p.mark}
                  alt=""
                  width="48"
                  height="48"
                  data-ui-projects=""
                />
                <b data-ui-projects="">{p.name}</b>
                <span className="chip-line" data-ui-projects="">
                  {p.description}
                </span>
                {p.tags?.length ? (
                  <span className="chip-tags" data-ui-projects="">
                    {p.tags.join(' · ')}
                  </span>
                ) : null}
              </span>
              {p.url ? (
                <a
                  className="pcard-link"
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Ver ao vivo: ${p.name} (abre em outra aba)`}
                  data-ui-projects=""
                >
                  Ver ao vivo
                  <svg viewBox="0 0 16 16" aria-hidden="true" data-ui-projects="">
                    <path d="M5 11 11 5M6 5h5v5" data-ui-projects=""></path>
                  </svg>
                </a>
              ) : null}
            </div>
            <div className="pmon" data-reveal="media" data-ui-projects="">
              <div className="pmon-tela" data-ui-projects="">
                <img
                  src={`${p.image}-1200.webp`}
                  srcSet={`${p.image}-800.webp 800w, ${p.image}-1200.webp 1200w, ${p.image}-2400.webp 2400w`}
                  sizes="(max-width: 720px) 84vw, min(760px, 56vw)"
                  alt={p.imageAlt}
                  data-zoom=""
                  width="2880"
                  height="1800"
                  loading="lazy"
                  decoding="async"
                  data-ui-projects=""
                />
              </div>
            </div>
            <div
              className="pcard-shade"
              aria-hidden="true"
              data-ui-projects=""
            ></div>
          </li>
        ))}
      </ol>
    </section>
  );
}
