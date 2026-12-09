/**
 * Trabalhos exibidos nos cards da seção "Projetos".
 *
 * Para adicionar um trabalho real, inclua um item em `projects` e coloque as
 * imagens em public/img/ (largura 800, 1200 e 2400 px, em .webp, proporção
 * 16:10, mais um símbolo quadrado de 48x48 px).
 *
 * Os itens atuais (Prado, Grau, Torra e Fermento) são DEMONSTRATIVOS e devem
 * ser substituídos por trabalhos reais da Wander Tech.
 */
export type Project = {
  /** Nome do projeto/cliente. */
  name: string;
  /** Descrição curta, exibida ao lado do nome. */
  description: string;
  /** Prefixo das imagens: usa `${image}-800.webp`, `-1200.webp` e `-2400.webp`. */
  image: string;
  /** Símbolo quadrado (48x48). */
  mark: string;
  /** Texto alternativo da captura de tela. */
  imageAlt: string;
  /** Endereço do projeto no ar (opcional; sem ele o botão não aparece). */
  url?: string;
  /** Etiquetas, como "Landing page" ou "E-commerce" (opcional). */
  tags?: string[];
  /** Cor de destaque do card. */
  tone: string;
  /** Marque como true somente para projetos fictícios. */
  demo?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Click Go',
    description: 'Delivery e compras locais em Ribas do Rio Pardo, MS.',
    image: '/img/lp-clickgo',
    mark: '/img/lp-clickgo-mark.webp',
    imageAlt: 'Página inicial do Click Go, aplicativo de delivery e compras locais',
    url: 'https://clickgoapp.vercel.app',
    tags: ['Landing page', 'Delivery', 'Aplicativo'],
    tone: '#3578f6',
  },
  {
    name: 'Prado',
    description: 'Financeiro de pequenas empresas, com o banco conectado.',
    image: '/img/lp-prado',
    mark: '/img/lp-prado-mark.webp',
    imageAlt: 'Landing page da Prado, do projeto demonstrativo',
    url: 'https://prado-demo.vercel.app',
    tone: '#7fa9c6',
    demo: true,
  },
  {
    name: 'Grau',
    description: 'Ótica com exame de vista e óculos prontos em até 7 dias.',
    image: '/img/lp-grau',
    mark: '/img/lp-grau-mark.webp',
    imageAlt: 'Landing page da Grau, do projeto demonstrativo',
    url: 'https://grau-demo.vercel.app',
    tone: '#8f96a0',
    demo: true,
  },
  {
    name: 'Torra',
    description: 'Café especial torrado na casa, toda terça.',
    image: '/img/lp-torra',
    mark: '/img/lp-torra-mark.webp',
    imageAlt: 'Landing page da Torra, do projeto demonstrativo',
    url: 'https://torra-demo.vercel.app',
    tone: '#a8794f',
    demo: true,
  },
  {
    name: 'Fermento',
    description: 'Pizza de massa de 48 horas, no forno a lenha.',
    image: '/img/lp-fermento',
    mark: '/img/lp-fermento-mark.webp',
    imageAlt: 'Landing page da Fermento, do projeto demonstrativo',
    url: 'https://fermento-demo.vercel.app',
    tone: '#c4553a',
    demo: true,
  },
];
