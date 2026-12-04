'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  readQuote,
  validateQuote,
  quoteSummary,
  quoteWhatsAppUrl,
  solutionOptions,
  investmentOptions,
  deadlineOptions,
  type QuoteData,
  type QuoteErrors,
} from '../lib/quote';

export function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const reviewTitleRef = useRef<HTMLHeadingElement>(null);
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [reviewData, setReviewData] = useState<QuoteData | null>(null);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (reviewData) reviewTitleRef.current?.focus();
  }, [reviewData]);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = readQuote(new FormData(event.currentTarget));
    const validation = validateQuote(data);
    setErrors(validation);
    const firstError = Object.keys(validation)[0];
    if (firstError) {
      (
        event.currentTarget.elements.namedItem(firstError) as HTMLElement | null
      )?.focus();
      return;
    }
    setReviewData(data);
  }
  function handleEdit() {
    setReviewData(null);
    requestAnimationFrame(() =>
      (
        formRef.current?.elements.namedItem('nome') as HTMLInputElement | null
      )?.focus(),
    );
  }
  return (
    <>
      <form
        id="quote-form"
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        hidden={reviewData !== null}
        aria-label="Solicitação de orçamento"
      >
        <div className="quote-panel-heading">
          <h2>Vamos conhecer seu projeto.</h2>
          <p>
            Campos com <span aria-hidden="true">*</span>
            <span className="visually-hidden">asterisco</span> são obrigatórios.
          </p>
        </div>
        <fieldset className="quote-section">
          <legend>
            <span aria-hidden="true">01</span>Seu contato
          </legend>
          <div className="quote-fields">
            <div className="quote-field">
              <label htmlFor="nome">
                Seu nome <span aria-hidden="true">*</span>
              </label>
              <input
                id="nome"
                name="nome"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={120}
                placeholder="Como podemos chamar você?"
                aria-describedby="nome-error"
                aria-invalid={Boolean(errors.nome)}
              />
              <p hidden={!errors.nome} className="quote-field-error" id="nome-error" role="alert">
                  {errors.nome}
                </p>
            </div>
            <div className="quote-field">
              <label htmlFor="whatsapp">
                WhatsApp <span aria-hidden="true">*</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                maxLength={25}
                minLength={10}
                placeholder="(67) 99999-9999"
                aria-describedby="whatsapp-hint whatsapp-error"
                aria-invalid={Boolean(errors.whatsapp)}
              />
              <p hidden={!errors.whatsapp}
                  className="quote-field-error"
                  id="whatsapp-error"
                  role="alert"
                >
                  {errors.whatsapp}
                </p>
              <small id="whatsapp-hint">Inclua o DDD.</small>
            </div>
            <div className="quote-field">
              <label htmlFor="email">
                E-mail <span className="quote-optional">(opcional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="voce@empresa.com.br"
                aria-describedby="email-error"
                aria-invalid={Boolean(errors.email)}
              />
              <p hidden={!errors.email} className="quote-field-error" id="email-error" role="alert">
                  {errors.email}
                </p>
            </div>
            <div className="quote-field">
              <label htmlFor="empresa">
                Empresa <span className="quote-optional">(opcional)</span>
              </label>
              <input
                id="empresa"
                name="empresa"
                type="text"
                autoComplete="organization"
                maxLength={120}
                placeholder="Nome da sua empresa"
                aria-describedby="empresa-error"
                aria-invalid={Boolean(errors.empresa)}
              />
              <p hidden={!errors.empresa}
                  className="quote-field-error"
                  id="empresa-error"
                  role="alert"
                >
                  {errors.empresa}
                </p>
            </div>
          </div>
        </fieldset>
        <fieldset className="quote-section">
          <legend>
            <span aria-hidden="true">02</span>Sobre o sistema
          </legend>
          <div className="quote-fields">
            <div className="quote-field quote-field-wide">
              <label htmlFor="tipo">
                Que tipo de solução você procura?{' '}
                <span aria-hidden="true">*</span>
              </label>
              <select
                defaultValue=""
                id="tipo"
                name="tipo"
                required
                aria-describedby="tipo-error"
                aria-invalid={Boolean(errors.tipo)}
              >
                <option value="" disabled>
                  Selecione uma opção
                </option>
                {solutionOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <p hidden={!errors.tipo} className="quote-field-error" id="tipo-error" role="alert">
                  {errors.tipo}
                </p>
            </div>
            <div className="quote-field quote-field-wide">
              <label htmlFor="descricao">
                O que o sistema precisa fazer? <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="descricao"
                name="descricao"
                required
                minLength={20}
                maxLength={2000}
                rows={5}
                placeholder="Ex.: Preciso organizar os pedidos da minha empresa, controlar o estoque e gerar relatórios de vendas."
                aria-describedby="descricao-hint descricao-error"
                aria-invalid={Boolean(errors.descricao)}
              ></textarea>
              <p hidden={!errors.descricao}
                  className="quote-field-error"
                  id="descricao-error"
                  role="alert"
                >
                  {errors.descricao}
                </p>
              <small id="descricao-hint">
                Conte seu objetivo e as funções principais. Se já usa alguma
                ferramenta, diga qual.
              </small>
            </div>
            <div className="quote-field">
              <label htmlFor="investimento">
                Investimento previsto{' '}
                <span className="quote-optional">(opcional)</span>
              </label>
              <select
                defaultValue=""
                id="investimento"
                name="investimento"
                aria-describedby="investimento-error"
                aria-invalid={Boolean(errors.investimento)}
              >
                {investmentOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <p hidden={!errors.investimento}
                  className="quote-field-error"
                  id="investimento-error"
                  role="alert"
                >
                  {errors.investimento}
                </p>
            </div>
            <div className="quote-field">
              <label htmlFor="prazo">
                Prazo desejado{' '}
                <span className="quote-optional">(opcional)</span>
              </label>
              <select
                defaultValue=""
                id="prazo"
                name="prazo"
                aria-describedby="prazo-error"
                aria-invalid={Boolean(errors.prazo)}
              >
                {deadlineOptions.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <p hidden={!errors.prazo} className="quote-field-error" id="prazo-error" role="alert">
                  {errors.prazo}
                </p>
            </div>
          </div>
        </fieldset>
        <div className="quote-submit">
          <button
            className="btn btn--md btn--primary"
            type="submit"
            data-ui-button=""
            disabled={!ready}
          >
            Revisar solicitação <span aria-hidden="true">→</span>
          </button>
          <p>Você poderá conferir os dados antes de continuar no WhatsApp.</p>
        </div>
        <noscript>
          <p className="quote-notice">
            Ative o JavaScript para preencher o formulário ou{' '}
            <a
              href="https://wa.me/5567993294329"
              target="_blank"
              rel="noopener noreferrer"
            >
              solicite seu orçamento diretamente pelo WhatsApp
            </a>
            .
          </p>
        </noscript>
      </form>
      <section
        id="quote-review"
        className="quote-review"
        aria-labelledby="review-title"
        hidden={reviewData === null}
      >
        <span className="quote-review-label">Tudo pronto para conversar</span>
        <h2 id="review-title" ref={reviewTitleRef} tabIndex={-1}>
          Confira sua solicitação.
        </h2>
        <p className="quote-review-description">
          Revise os dados e continue para falar com a Wander Tech.
        </p>
        <dl id="quote-summary" className="quote-summary">
          {reviewData &&
            quoteSummary(reviewData).map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
        </dl>
        <div className="quote-review-actions">
          <a
            id="quote-whatsapp"
            href={reviewData ? quoteWhatsAppUrl(reviewData) : undefined}
            className="btn btn--md btn--primary"
            target="_blank"
            rel="noopener noreferrer"
            data-ui-button=""
          >
            Continuar no WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <button
            id="quote-edit"
            className="quote-edit"
            type="button"
            onClick={handleEdit}
          >
            Editar informações
          </button>
        </div>
        <p className="quote-review-note">
          O WhatsApp abrirá com o resumo preenchido. Confirme o envio na
          conversa para solicitar seu orçamento.
        </p>
      </section>
    </>
  );
}
