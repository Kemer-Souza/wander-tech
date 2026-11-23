# Wander Tech

Site institucional responsivo inspirado na referência solicitada: https://profitize.com.br/.

## Executar

Requer Node.js 20 ou superior. Não há dependências para instalar.

```sh
npm run dev
```

Abra http://localhost:3000. Para outra porta: defina a variável de ambiente PORT antes de iniciar.

## Estrutura

- `index.html`: conteúdo e links da empresa.
- `orcamento/index.html` e `orcamento/quote.css`: página responsiva para solicitar orçamento.
- `scripts/quote.js`: validação dos dados e revisão antes de continuar no WhatsApp.
- `styles.css`: estilos e comportamento responsivo da referência.
- `wander.css`: ajustes da identidade Wander Tech.
- `scripts/`: menu, projetos e interação da apresentação do processo.
- `_astro/`: módulos de animação e efeitos visuais da referência.
- `img/`, `fonts/` e `art/`: arquivos locais, sem dependência do servidor da referência.
- `img/hero/tech-*.svg`: ilustrações vetoriais originais de processador, código e rede digital.
- `server.mjs`: servidor estático de desenvolvimento, sem dependências.

## Contato

- WhatsApp: +55 (67) 99329-4329.
- E-mail: tecnologiawnader@gmail.com (conforme informado).
- Os botões “Solicitar um orçamento” abrem `/orcamento/`, com nome, WhatsApp, tipo de solução e descrição obrigatórios; e-mail, empresa, investimento e prazo são opcionais.
- O visitante revisa os dados e abre o WhatsApp com o resumo preenchido; o envio é confirmado na conversa. O formulário não grava os dados no servidor nem envia e-mails.
- O link de contato “WhatsApp” continua disponível para uma conversa direta.

## Conteúdo e referência

O layout de base, os efeitos, as fontes e parte das imagens foram obtidos da referência pública solicitada pelo usuário. A identidade atual mantém o tema black, com superfícies em cinza frio, destaques azuis e ilustrações tecnológicas originais na hero. A marca, o símbolo W, a apresentação do processo e os textos institucionais foram adaptados à Wander Tech. Os projetos Prado, Grau, Torra e Fermento estão identificados como referências demonstrativas, sem atribuição de autoria ou relação comercial à Wander Tech. Os mockups Wander Studio são ilustrativos do processo.

As tags de publicidade, analytics, verificações de propriedade, contatos, links sociais e dados estruturados da empresa de referência foram removidos. O projeto pode ser servido como arquivos estáticos em qualquer hospedagem compatível.

## Verificação

Verificação local concluída: sintaxe de 13 módulos JavaScript, estrutura e referências de 6 SVGs, 40 rotas de arquivos locais respondendo HTTP 200 e âncoras internas válidas. Os botões azuis têm contraste de 5,17:1 no estado padrão e 4,58:1 no hover com texto branco. A inspeção visual em navegador não pôde ser executada porque não há navegador conectado nesta sessão.


### Solicitação de orçamento

Validados: rotas `/orcamento` e `/orcamento/`, arquivos da página via HTTP 200, sintaxe dos módulos, cinco botões de acesso, rótulos dos campos, dados obrigatórios, revisão, mensagem para o WhatsApp e edição sem perda dos dados. O servidor continua respondendo 404 para arquivos ocultos e 405 para POST. A revisão visual permanece pendente por falta de navegador conectado.
