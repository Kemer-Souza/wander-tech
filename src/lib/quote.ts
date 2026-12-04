export const WHATSAPP_NUMBER = '5567993294329';
export const solutionOptions = [
  ['sistema', 'Sistema web / plataforma'],
  ['gestao', 'Sistema de gestão interno'],
  ['app', 'Aplicativo para celular'],
  ['integracao', 'Automação / integração entre sistemas'],
  ['site', 'Site / loja virtual'],
  ['melhoria', 'Melhorias em um sistema existente'],
  ['orientacao', 'Ainda preciso de orientação'],
] as const;
export const investmentOptions = [
  ['', 'Ainda não defini'],
  ['ate-5', 'Até R$ 5 mil'],
  ['5-10', 'De R$ 5 mil a R$ 10 mil'],
  ['10-25', 'De R$ 10 mil a R$ 25 mil'],
  ['25-50', 'De R$ 25 mil a R$ 50 mil'],
  ['acima-50', 'Acima de R$ 50 mil'],
] as const;
export const deadlineOptions = [
  ['', 'Sem prazo definido'],
  ['urgente', 'O quanto antes'],
  ['3-meses', 'Em até 3 meses'],
  ['6-meses', 'Em até 6 meses'],
  ['mais-6', 'Mais de 6 meses'],
] as const;
export type QuoteData = {
  nome: string;
  whatsapp: string;
  email: string;
  empresa: string;
  tipo: string;
  descricao: string;
  investimento: string;
  prazo: string;
};
export type QuoteErrors = Partial<Record<keyof QuoteData, string>>;
export function readQuote(form: FormData): QuoteData {
  return Object.fromEntries(
    [
      'nome',
      'whatsapp',
      'email',
      'empresa',
      'tipo',
      'descricao',
      'investimento',
      'prazo',
    ].map((key) => [key, String(form.get(key) ?? '').trim()]),
  ) as QuoteData;
}
export function validateQuote(data: QuoteData): QuoteErrors {
  const errors: QuoteErrors = {};
  if (data.nome.length < 2 || data.nome.length > 120)
    errors.nome = 'Informe seu nome, com 2 a 120 caracteres.';
  const digits = data.whatsapp.replace(/\D/g, '');
  if (
    !/^[+\d\s().-]+$/.test(data.whatsapp) ||
    digits.length < 10 ||
    digits.length > 15 ||
    data.whatsapp.length > 25
  )
    errors.whatsapp = 'Informe um WhatsApp válido com DDD.';
  if (
    data.email &&
    (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254)
  )
    errors.email = 'Informe um e-mail válido.';
  if (data.empresa.length > 120)
    errors.empresa = 'Use até 120 caracteres para o nome da empresa.';
  if (!solutionOptions.some(([value]) => value === data.tipo))
    errors.tipo = 'Selecione o tipo de solução.';
  if (data.descricao.length < 20 || data.descricao.length > 2000)
    errors.descricao = 'Descreva o sistema com 20 a 2.000 caracteres.';
  if (!investmentOptions.some(([value]) => value === data.investimento))
    errors.investimento = 'Selecione uma faixa de investimento.';
  if (!deadlineOptions.some(([value]) => value === data.prazo))
    errors.prazo = 'Selecione o prazo desejado.';
  return errors;
}
function optionLabel(
  options: readonly (readonly [string, string])[],
  value: string,
) {
  return options.find(([key]) => key === value)?.[1] ?? 'Não informado';
}
export function quoteSummary(data: QuoteData) {
  return [
    ['Nome', data.nome],
    ['WhatsApp', data.whatsapp],
    ['E-mail', data.email || 'Não informado'],
    ['Empresa', data.empresa || 'Não informada'],
    ['Tipo de solução', optionLabel(solutionOptions, data.tipo)],
    ['Sobre o sistema', data.descricao],
    [
      'Investimento previsto',
      optionLabel(investmentOptions, data.investimento),
    ],
    ['Prazo desejado', optionLabel(deadlineOptions, data.prazo)],
  ];
}
export function quoteWhatsAppUrl(data: QuoteData) {
  const message = [
    'Olá, Wander Tech! Gostaria de solicitar um orçamento.',
    ...quoteSummary(data).map(([label, value]) => label + ': ' + value),
  ].join('\n\n');
  return (
    'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message)
  );
}
