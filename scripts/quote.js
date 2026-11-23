const form = document.querySelector('#quote-form');
const review = document.querySelector('#quote-review');
const summary = document.querySelector('#quote-summary');
const whatsappLink = document.querySelector('#quote-whatsapp');
const fields = form.elements;

function validate(field) {
  const value = field.value.trim();
  let message = '';
  if (field.name === 'nome' && value.length < 2) {
    message = 'Informe seu nome com pelo menos 2 caracteres.';
  }
  if (field.name === 'whatsapp') {
    const digits = value.replace(/\D/g, '');
    if (!/^[+\d\s().-]+$/.test(value) || digits.length < 10 || digits.length > 15) {
      message = 'Informe um WhatsApp válido com DDD, por exemplo (67) 99999-9999.';
    }
  }
  if (field.name === 'descricao' && value.length < 20) {
    message = 'Conte um pouco mais sobre o sistema, com pelo menos 20 caracteres.';
  }
  field.setCustomValidity(message);
}

for (const name of ['nome', 'whatsapp', 'descricao']) {
  fields.namedItem(name).addEventListener('input', event => validate(event.target));
}

form.addEventListener('submit', event => {
  event.preventDefault();
  for (const name of ['nome', 'whatsapp', 'descricao']) validate(fields.namedItem(name));
  if (!form.reportValidity()) return;

  const value = name => fields.namedItem(name).value.trim();
  const choice = name => fields.namedItem(name).selectedOptions[0].textContent;
  const entries = [
    ['Nome', value('nome')],
    ['WhatsApp', value('whatsapp')],
    ['E-mail', value('email') || 'Não informado'],
    ['Empresa', value('empresa') || 'Não informada'],
    ['Tipo de solução', choice('tipo')],
    ['Sobre o sistema', value('descricao')],
    ['Investimento previsto', choice('investimento')],
    ['Prazo desejado', choice('prazo')],
  ];

  summary.replaceChildren();
  for (const [label, content] of entries) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = content;
    row.append(term, description);
    summary.append(row);
  }

  const message = [
    'Olá, Wander Tech! Gostaria de solicitar um orçamento.',
    ...entries.map(([label, content]) => label + ': ' + content),
  ].join('\n\n');
  whatsappLink.href = 'https://wa.me/5567993294329?text=' + encodeURIComponent(message);
  form.hidden = true;
  review.hidden = false;
  document.querySelector('#review-title').focus();
});

document.querySelector('#quote-edit').addEventListener('click', () => {
  review.hidden = true;
  form.hidden = false;
  fields.namedItem('nome').focus();
});

form.querySelector('[type="submit"]').disabled = false;
