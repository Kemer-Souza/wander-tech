import type { Metadata } from 'next';
import Link from 'next/link';
import { Brand } from '../../components/brand';
import { QuoteForm } from '../../components/quote-form';
import './quote.css';

export const metadata: Metadata = {
  title: 'Solicitar um orçamento',
  description:
    'Conte sua ideia e solicite um orçamento de sistema, aplicativo ou solução digital sob medida com a Wander Tech.',
};
export default function QuotePage() {
  return (
    <div className="quote-page">
      <a className="skip" href="#conteudo">
        Pular para o formulário
      </a>
      <header className="quote-header">
        <div className="container quote-header-row">
          <Link
            className="quote-logo"
            href="/"
            aria-label="Wander Tech, início"
          >
            <Brand />
          </Link>
          <Link className="quote-back" href="/">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="m11.5 5-5 5 5 5M7 10h10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Voltar ao site
          </Link>
        </div>
      </header>
      <main id="conteudo" className="container quote-layout">
        <div className="quote-intro">
          <span className="pill">Solicite um orçamento</span>
          <h1>
            Uma boa ideia. <br />
            Um sistema <br />
            <span>feito para você.</span>
          </h1>
          <p className="quote-lead">
            Conte o que você precisa. Vamos entender o seu negócio e pensar na
            solução certa para o seu próximo passo.
          </p>
          <ol className="quote-steps" aria-label="Como funciona">
            <li>
              <span className="quote-step-number" aria-hidden="true">
                01
              </span>
              <div>
                <h2>Você conta sua ideia</h2>
                <p>Compartilhe o objetivo e as funções que imagina.</p>
              </div>
            </li>
            <li>
              <span className="quote-step-number" aria-hidden="true">
                02
              </span>
              <div>
                <h2>Alinhamos os detalhes</h2>
                <p>Conversamos sobre escopo, prioridades e prazo.</p>
              </div>
            </li>
            <li>
              <span className="quote-step-number" aria-hidden="true">
                03
              </span>
              <div>
                <h2>Uma proposta para o seu projeto</h2>
                <p>Você recebe um orçamento com os próximos passos.</p>
              </div>
            </li>
          </ol>
          <div className="quote-help">
            <span className="quote-help-mark" aria-hidden="true">
              ↗
            </span>
            <p>
              <strong>A ideia ainda está no começo?</strong>
              <br />
              Tudo bem. Conte o que souber e definimos o restante juntos.
            </p>
          </div>
        </div>
        <div className="quote-panel">
          <QuoteForm />
        </div>
      </main>
      <footer className="quote-footer container">
        <p>© 2026 Wander Tech</p>
        <p>Design que conecta. Tecnologia que transforma.</p>
      </footer>
    </div>
  );
}
