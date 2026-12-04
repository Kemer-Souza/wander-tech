import { RollingText } from './rolling-text';
import { SectionLink } from './section-link';
import Link from 'next/link';
import type { CSSProperties } from 'react';

export function Footer() {
  return (
    <footer
      data-menu-background=""
      className="contato"
      id="contato"
      aria-labelledby="contato-title"
      data-ui-footer=""
    >
      <div
        className="container contato-top"
        data-reveal="grupo"
        data-ui-footer=""
      >
        <span className="pill" data-ui-footer="">
          Vamos conversar?
        </span>
        <h2 className="contato-title" id="contato-title" data-ui-footer="">
          Seu próximo passo começa aqui.
        </h2>
        <Link
          href="/orcamento"
          className="btn btn--md btn--primary"
          data-cta="rodape"
          data-ui-footer="true"
          data-ui-button=""
        >
          <span className="btn-label" data-ui-button="">
            <RollingText>Solicitar um orçamento</RollingText>
          </span>
        </Link>
      </div>
      <div className="container" data-ui-footer="">
        <div className="contato-cols" data-ui-footer="">
          <div className="col col--brand" data-ui-footer="">
            <span className="logo" data-ui-brand="">
              <span className="logo-mark" aria-hidden="true" data-ui-brand="">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <path
                    d="M17 30 31 70 50 39 69 70 83 30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="logo-word" data-ui-brand="">
                wander tech
              </span>
            </span>
            <p data-ui-footer="">
              Design que conecta. Tecnologia que transforma.
            </p>
          </div>
          <nav className="col" aria-label="Navegação" data-ui-footer="">
            <p className="col-title" data-ui-footer="">
              Navegação
            </p>
            <ul data-ui-footer="">
              <li data-ui-footer="">
                <SectionLink
                  href="#construimos"
                  className="astro-okcsjmol"
                  data-ui-footer=""
                >
                  <RollingText>O que construímos</RollingText>
                </SectionLink>
              </li>
              <li data-ui-footer="">
                <SectionLink
                  href="#projetos"
                  className="astro-okcsjmol"
                  data-ui-footer=""
                >
                  <RollingText>Projetos</RollingText>
                </SectionLink>
              </li>
              <li data-ui-footer="">
                <SectionLink
                  href="#processo"
                  className="astro-okcsjmol"
                  data-ui-footer=""
                >
                  <RollingText>Nosso processo</RollingText>
                </SectionLink>
              </li>
            </ul>
          </nav>
          <nav className="col" aria-label="Nosso processo" data-ui-footer="">
            <p className="col-title" data-ui-footer="">
              Nosso processo
            </p>
            <ul data-ui-footer="">
              <li data-ui-footer="">
                <SectionLink
                  href="#processo"
                  className="astro-okcsjmol"
                  data-ui-footer=""
                >
                  <RollingText>Estratégia</RollingText>
                </SectionLink>
              </li>
              <li data-ui-footer="">
                <SectionLink
                  href="#processo"
                  className="astro-okcsjmol"
                  data-ui-footer=""
                >
                  <RollingText>Design</RollingText>
                </SectionLink>
              </li>
              <li data-ui-footer="">
                <SectionLink
                  href="#processo"
                  className="astro-okcsjmol"
                  data-ui-footer=""
                >
                  <RollingText>Desenvolvimento</RollingText>
                </SectionLink>
              </li>
            </ul>
          </nav>
          <nav
            className="col col--contact"
            aria-label="Contato"
            data-ui-footer=""
          >
            <p className="col-title" data-ui-footer="">
              Vamos conversar
            </p>
            <ul data-ui-footer="">
              <li data-ui-footer="">
                <a
                  href="https://wa.me/5567993294329?text=Ol%C3%A1!%20Quero%20conversar%20sobre%20um%20projeto%20com%20a%20Wander%20Tech."
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ui-footer=""
                >
                  <RollingText>WhatsApp</RollingText>
                </a>
              </li>
              <li data-ui-footer="">
                <a href="mailto:tecnologiawnader@gmail.com" data-ui-footer="">
                  tecnologiawnader@gmail.com
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <div className="contato-mark" data-ui-footer="">
        <div
          className="contato-art"
          data-footer-art=""
          aria-hidden="true"
          data-ui-footer=""
        >
          <div className="contato-veil" data-ui-footer=""></div>
        </div>
        <p
          className="wordmark"
          data-wordmark=""
          aria-hidden="true"
          data-ui-footer=""
        >
          wander tech
        </p>
        <p className="copyright" data-ui-footer="">
          © 2026 Wander Tech
        </p>
      </div>
    </footer>
  );
}
