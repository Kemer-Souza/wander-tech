# Wander Tech

Site institucional em Next.js (App Router), React e TypeScript, com animações em GSAP. A identidade visual, os efeitos de lupa e o fluxo de orçamento da versão estática foram preservados.

## Executar

Requer Node.js 20.9 ou superior e npm.

```sh
npm install
npm run dev
```

Abra http://localhost:3000. A página de orçamento está em /orcamento.

## Verificar e publicar

```sh
npm run typecheck
npm test
npm run build
npm start
```

O build usa webpack. A configuração usa trabalhadores em threads e a API do TypeScript para também permitir a compilação em ambientes que bloqueiam subprocessos. As páginas são pré-renderizadas pelo Next.js. Publique em uma hospedagem compatível com Next.js; o servidor estático anterior foi substituído.

## Estrutura

- src/app/: layout, metadados, página inicial, orçamento e estilos.
- src/data/projects.ts: dados dos cards de projetos (nome, descrição, imagem, link, etiquetas). Para adicionar um trabalho real, edite esse arquivo.
- src/components/: navegação acessível, seções da página inicial, rodapé e formulário React.
- src/lib/quote.ts: opções, normalização, validação, resumo e mensagem de orçamento.
- src/lib/effects/: renderizadores WebGL e ASCII com inicialização e limpeza ao navegar.
- public/: imagens, ilustrações SVG, fontes e arte ASCII locais.
- tests/quote.test.mjs: regressões de validação e geração da solicitação.

## Orçamentos e contato

Os botões “Solicitar um orçamento” levam ao formulário. Nome, WhatsApp, tipo de solução e descrição são obrigatórios. E-mail, empresa, investimento e prazo são opcionais. O visitante revisa os dados, abre o WhatsApp com o resumo e confirma o envio na conversa. Os dados não são gravados no servidor nem enviados por e-mail.

- WhatsApp: +55 (67) 99329-4329.
- E-mail: tecnologiawnader@gmail.com (conforme informado).

## Animações

GSAP e ScrollTrigger controlam entradas e sobreposição dos cards. Os efeitos são desfeitos ao trocar de página e respeitam prefers-reduced-motion. A lupa dos cards usa um shader WebGL existente; a lupa do rodapé amplia a arte ASCII. Ambos mostram WANDERTECH e liberam eventos, observadores e recursos ao desmontar. Não é necessário Three.js para esses efeitos.

## Histórico e referência visual

O commit fdba0feabbb34a48fd296b8905e6aa60999378e2 preserva a versão estática antes da migração, incluindo a página de orçamento.

O layout de base, fontes e parte das imagens vieram da referência pública https://profitize.com.br/, solicitada na criação do site. Marca, símbolo W, textos e ilustrações tecnológicas foram adaptados à Wander Tech. Prado, Grau, Torra e Fermento continuam identificados como projetos demonstrativos da referência, sem atribuição de autoria ou relação comercial à Wander Tech. Os mockups Wander Studio são ilustrativos. Tags de publicidade, analytics, contatos e dados estruturados da referência foram removidos.
