import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(
  new URL('../src/lib/quote.ts', import.meta.url),
  'utf8',
);
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2020,
  },
}).outputText;
const { readQuote, validateQuote, quoteSummary, quoteWhatsAppUrl } =
  await import(
    'data:text/javascript;base64,' + Buffer.from(compiled).toString('base64')
  );
const valid = {
  nome: 'Ana Teste',
  whatsapp: '(67) 99999-1234',
  email: '',
  empresa: '',
  tipo: 'gestao',
  descricao:
    'Preciso controlar os pedidos, o estoque e os relatórios de vendas.',
  investimento: '',
  prazo: '',
};

test('aceita os campos opcionais vazios e identifica os oito itens do resumo', () => {
  assert.deepEqual(validateQuote(valid), {});
  assert.equal(quoteSummary(valid).length, 8);
  assert.deepEqual(
    quoteSummary(valid).find(([label]) => label === 'E-mail'),
    ['E-mail', 'Não informado'],
  );
});
test('normaliza o formulário antes de validar nome e descrição vazios', () => {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    ...valid,
    nome: '   ',
    descricao: '    ',
  }))
    form.set(key, value);
  const normalized = readQuote(form);
  assert.equal(normalized.nome, '');
  assert.ok(validateQuote(normalized).nome);
  assert.ok(validateQuote(normalized).descricao);
});
test('rejeita telefone sem DDD, letras, e-mail inválido e descrição longa', () => {
  for (const whatsapp of ['999991234', '(67) ABCDE-1234', '1'.repeat(16)])
    assert.ok(validateQuote({ ...valid, whatsapp }).whatsapp);
  assert.ok(validateQuote({ ...valid, email: 'email-invalido' }).email);
  assert.ok(validateQuote({ ...valid, descricao: 'a'.repeat(2001) }).descricao);
});
test('rejeita opções que não fazem parte do formulário', () => {
  assert.ok(validateQuote({ ...valid, tipo: 'outra' }).tipo);
  assert.ok(validateQuote({ ...valid, investimento: 'alterado' }).investimento);
  assert.ok(validateQuote({ ...valid, prazo: 'alterado' }).prazo);
});
test('codifica acentos, quebras de linha e caracteres especiais para o WhatsApp correto', () => {
  const data = {
    ...valid,
    empresa: 'Café & Cia #1',
    descricao:
      'Quero gestão de pedidos & relatórios.\nTambém preciso de integração.',
  };
  const url = new URL(quoteWhatsAppUrl(data));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/5567993294329');
  const message = url.searchParams.get('text');
  assert.ok(message.includes(data.empresa));
  assert.ok(message.includes(data.descricao));
  assert.ok(message.includes('Sistema de gestão interno'));
  assert.ok(message.includes('Ainda não defini'));
  assert.equal([...url.searchParams.keys()].length, 1);
});
