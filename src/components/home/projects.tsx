import Link from 'next/link';
import type { CSSProperties } from 'react';

export function Projects() {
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
              Explore referências que traduzem a direção visual deste site.
              Projetos demonstrativos da referência, apresentados para inspirar
              o seu próximo projeto.
            </p>
          </div>
        </header>
      </div>
      <ol className="stack" data-stack="" data-ui-projects="">
        <li
          className="pcard"
          style={{ '--i': '0', '--tom': '#7fa9c6' } as CSSProperties}
          data-pcard=""
          data-ui-projects=""
        >
          <div className="pcard-head" data-ui-projects="">
            <span className="chip" data-ui-projects="">
              <img
                className="chip-mark"
                src="/img/lp-prado-mark.webp"
                alt=""
                width="48"
                height="48"
                data-ui-projects=""
              />
              <b data-ui-projects="">Prado</b>
              <span className="chip-line" data-ui-projects="">
                Financeiro de pequenas empresas, com o banco conectado.
              </span>
            </span>
            <a
              className="pcard-link"
              href="https://prado-demo.vercel.app"
              target="_blank"
              rel="noopener"
              aria-label="Ver ao vivo: Prado (abre em outra aba)"
              data-ui-projects=""
            >
              Ver ao vivo
              <svg viewBox="0 0 16 16" aria-hidden="true" data-ui-projects="">
                <path d="M5 11 11 5M6 5h5v5" data-ui-projects=""></path>
              </svg>
            </a>
          </div>
          <div className="pmon" data-reveal="media" data-ui-projects="">
            <div className="pmon-tela" data-ui-projects="">
              <img
                src="/img/lp-prado-1200.webp"
                srcSet="/img/lp-prado-800.webp 800w, /img/lp-prado-1200.webp 1200w, /img/lp-prado-2400.webp 2400w"
                sizes="(max-width: 720px) 84vw, min(760px, 56vw)"
                alt="Landing page da Prado, do projeto demonstrativo"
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
        <li
          className="pcard"
          style={{ '--i': '1', '--tom': '#8f96a0' } as CSSProperties}
          data-pcard=""
          data-ui-projects=""
        >
          <div className="pcard-head" data-ui-projects="">
            <span className="chip" data-ui-projects="">
              <img
                className="chip-mark"
                src="/img/lp-grau-mark.webp"
                alt=""
                width="48"
                height="48"
                data-ui-projects=""
              />
              <b data-ui-projects="">Grau</b>
              <span className="chip-line" data-ui-projects="">
                Ótica com exame de vista e óculos prontos em até 7 dias.
              </span>
            </span>
            <a
              className="pcard-link"
              href="https://grau-demo.vercel.app"
              target="_blank"
              rel="noopener"
              aria-label="Ver ao vivo: Grau (abre em outra aba)"
              data-ui-projects=""
            >
              Ver ao vivo
              <svg viewBox="0 0 16 16" aria-hidden="true" data-ui-projects="">
                <path d="M5 11 11 5M6 5h5v5" data-ui-projects=""></path>
              </svg>
            </a>
          </div>
          <div className="pmon" data-reveal="media" data-ui-projects="">
            <div className="pmon-tela" data-ui-projects="">
              <img
                src="/img/lp-grau-1200.webp"
                srcSet="/img/lp-grau-800.webp 800w, /img/lp-grau-1200.webp 1200w, /img/lp-grau-2400.webp 2400w"
                sizes="(max-width: 720px) 84vw, min(760px, 56vw)"
                alt="Landing page da Grau, do projeto demonstrativo"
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
        <li
          className="pcard"
          style={{ '--i': '2', '--tom': '#a8794f' } as CSSProperties}
          data-pcard=""
          data-ui-projects=""
        >
          <div className="pcard-head" data-ui-projects="">
            <span className="chip" data-ui-projects="">
              <img
                className="chip-mark"
                src="/img/lp-torra-mark.webp"
                alt=""
                width="48"
                height="48"
                data-ui-projects=""
              />
              <b data-ui-projects="">Torra</b>
              <span className="chip-line" data-ui-projects="">
                Café especial torrado na casa, toda terça.
              </span>
            </span>
            <a
              className="pcard-link"
              href="https://torra-demo.vercel.app"
              target="_blank"
              rel="noopener"
              aria-label="Ver ao vivo: Torra (abre em outra aba)"
              data-ui-projects=""
            >
              Ver ao vivo
              <svg viewBox="0 0 16 16" aria-hidden="true" data-ui-projects="">
                <path d="M5 11 11 5M6 5h5v5" data-ui-projects=""></path>
              </svg>
            </a>
          </div>
          <div className="pmon" data-reveal="media" data-ui-projects="">
            <div className="pmon-tela" data-ui-projects="">
              <img
                src="/img/lp-torra-1200.webp"
                srcSet="/img/lp-torra-800.webp 800w, /img/lp-torra-1200.webp 1200w, /img/lp-torra-2400.webp 2400w"
                sizes="(max-width: 720px) 84vw, min(760px, 56vw)"
                alt="Landing page da Torra, do projeto demonstrativo"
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
        <li
          className="pcard"
          style={{ '--i': '3', '--tom': '#c4553a' } as CSSProperties}
          data-pcard=""
          data-ui-projects=""
        >
          <div className="pcard-head" data-ui-projects="">
            <span className="chip" data-ui-projects="">
              <img
                className="chip-mark"
                src="/img/lp-fermento-mark.webp"
                alt=""
                width="48"
                height="48"
                data-ui-projects=""
              />
              <b data-ui-projects="">Fermento</b>
              <span className="chip-line" data-ui-projects="">
                Pizza de massa de 48 horas, no forno a lenha.
              </span>
            </span>
            <a
              className="pcard-link"
              href="https://fermento-demo.vercel.app"
              target="_blank"
              rel="noopener"
              aria-label="Ver ao vivo: Fermento (abre em outra aba)"
              data-ui-projects=""
            >
              Ver ao vivo
              <svg viewBox="0 0 16 16" aria-hidden="true" data-ui-projects="">
                <path d="M5 11 11 5M6 5h5v5" data-ui-projects=""></path>
              </svg>
            </a>
          </div>
          <div className="pmon" data-reveal="media" data-ui-projects="">
            <div className="pmon-tela" data-ui-projects="">
              <img
                src="/img/lp-fermento-1200.webp"
                srcSet="/img/lp-fermento-800.webp 800w, /img/lp-fermento-1200.webp 1200w, /img/lp-fermento-2400.webp 2400w"
                sizes="(max-width: 720px) 84vw, min(760px, 56vw)"
                alt="Landing page da Fermento, do projeto demonstrativo"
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
      </ol>
    </section>
  );
}
