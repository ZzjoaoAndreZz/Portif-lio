export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  liveUrl: string;
  col1Images: [string, string];
  col2Image: string;
  galleryImages?: Array<{ src: string; label: string }>;
}

export const HERO_PORTRAIT_URL =
  '/assets/aistudio/Gemini_Generated_Image_98b0c307832ed04f_c8b7ee56.jpeg';

export const ABOUT_DECOR_IMAGES = {
  moon: {
    url: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
    alt: 'Escultura 3D metálica em formato de lua',
  },
  objectLeft: {
    url: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
    alt: 'Objeto geométrico 3D decorativo',
  },
  lego: {
    url: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
    alt: 'Bloco 3D estilizado',
  },
  groupRight: {
    url: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
    alt: 'Ilustração 3D de cursor digital',
  },
} as const;

export const MARQUEE_IMAGES: string[] = [
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/248bfc5d-56db-4239-9b8b-55d078c89c70.webp',
  '/assets/aistudio/image_566eea80.png',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7ada20e6-bbc6-453e-b6a4-680482f45f83.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3bf83841-dc08-4ce8-8854-b34e6bbe7dd9.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f5d2e3bf-2320-43f8-94ec-8b451f0537d8.webp',
  '/assets/aistudio/image_23902c84.png',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12228a3b-6b4d-4054-87b2-0b7b2e21a464.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/55e16004-e636-4340-8194-9719ea9f0033.webp',
  '/assets/aistudio/image_566eea80.png',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7e8cae29-2041-43ae-ae70-4aa1ca292eba.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/18674b94-060b-4a3b-9fd4-5d25a0951ace.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ef3346bf-f2a4-4657-8941-0b7dbf781c0e.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f43de64a-7d88-4b0b-b9cb-d93ae4378f7d.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/02e9b7cc-3194-4206-b4d5-6280cce7170f.webp',
  '/assets/aistudio/image_23902c84.png',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/0fcce704-0219-4d80-876f-fe1effbef7b5.webp',
  '/assets/aistudio/image_566eea80.png',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ec416072-5508-4057-81b3-db72b42c510c.webp',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c95010ee-ded7-45ac-82ca-b76f4e742dd7.webp',
  '/assets/aistudio/image_23902c84.png',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/5f31a038-b188-4d05-81e9-1427fc36609b.webp',
];

export const MARQUEE_ROW_1 = MARQUEE_IMAGES.slice(0, 11);
export const MARQUEE_ROW_2 = MARQUEE_IMAGES.slice(11);

export const SKILLS: string[] = [
  'Desenvolvimento Full Stack',
  'React',
  'Angular',
  'Node.js',
  'TypeScript',
  'MongoDB',
  'Automação com IA',
  'Dashboards e Sistemas Web',
  'Software Desktop',
  'Gerência de Projetos',
  'APIs e Integrações',
  'Design Web Responsivo',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Desenvolvimento Full Stack',
    description:
      'Aplicações web completas, da interface ao servidor e ao banco de dados, construídas com React, Angular, Node.js, TypeScript e MongoDB.',
  },
  {
    number: '02',
    name: 'Sites e Landing Pages',
    description:
      'Sites limpos, modernos e focados em conversão, feitos para apresentar uma empresa com clareza e transformar visitantes em clientes.',
  },
  {
    number: '03',
    name: 'Dashboards e Sistemas',
    description:
      'Dashboards e sistemas internos sob medida para organizar dados, prazos, finanças, projetos e a rotina em um só lugar.',
  },
  {
    number: '04',
    name: 'Automação com IA',
    description:
      'Automações com inteligência artificial para economizar tempo, organizar informações, responder mais rápido e reduzir trabalho repetitivo em pequenos negócios.',
  },
  {
    number: '05',
    name: 'Software Desktop',
    description:
      'Sistemas desktop feitos para necessidades específicas de cada empresa.',
  },
  {
    number: '06',
    name: 'MVPs e Protótipos',
    description:
      'Protótipos rápidos para validar uma ideia antes de construir o produto completo, com escopo claro e primeira versão prática.',
  },
];

export const PRICING_INFO = {
  heading: 'Preço',
  description:
    'Orçamento sob consulta, conforme o escopo do projeto. Fale comigo para conversarmos sobre sua ideia, prazo e a melhor solução para o seu negócio.',
};

export const CONTACT_INFO = {
  email: 'joaoandre.fp@gmail.com',
  linkedinLabel: 'linkedin.com/in/joão-andré-fag1234',
  linkedinUrl: 'https://www.linkedin.com/in/jo%C3%A3o-andr%C3%A9-fag1234',
  location: 'Itajubá, Minas Gerais, Brasil',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'painel-unifei',
    number: '01',
    name: 'Painel UNIFEI',
    category: 'Sistema Web',
    year: '2026',
    role: 'Dashboard Acadêmico & Desenvolvimento Full Stack',
    summary:
      'Plataforma de controle acadêmico sob medida para estudantes da UNIFEI em Itajubá, reunindo grade curricular por período, cálculo ponderado de notas, controle de faltas, agenda e rotina sincronizados em um só ambiente.',
    liveUrl: 'https://painel-unifei-2026.web.app/',
    col1Images: [
      '/assets/aistudio/image_566eea80.png',
      '/assets/aistudio/image_a91d76d3.png',
    ],
    col2Image: '/assets/aistudio/image_d07d32b0.png',
    galleryImages: [
      { src: '/assets/aistudio/image_d07d32b0.png', label: 'Dashboard Principal' },
      { src: '/assets/aistudio/image_566eea80.png', label: 'Acesso Privado' },
      { src: '/assets/aistudio/image_a91d76d3.png', label: 'Grade de Matérias' },
    ],
  },
  {
    id: 'autom-studio',
    number: '02',
    name: 'Autom Studio',
    category: 'Sites & IA',
    year: '2026',
    role: 'Landing Page Editorial & Automação com IA',
    summary:
      'Vitrine interativa para sites em código próprio e agentes de inteligência artificial conectados a WhatsApp, agenda automática, CRM e integrações sob medida para acelerar vendas e atendimento.',
    liveUrl: 'https://autom-studio-web.web.app/',
    col1Images: [
      '/assets/aistudio/image_494d10dc.png',
      '/assets/aistudio/image_1ab60370.png',
    ],
    col2Image: '/assets/aistudio/image_23902c84.png',
    galleryImages: [
      { src: '/assets/aistudio/image_23902c84.png', label: 'Capa Editorial' },
      { src: '/assets/aistudio/image_494d10dc.png', label: 'Mapa de Entregas' },
      { src: '/assets/aistudio/image_1ab60370.png', label: 'Detalhe de Serviço' },
      { src: '/assets/aistudio/image_6039c859.png', label: 'Diagnóstico & Escopo' },
    ],
  },
];

export const ABOUT_PARAGRAPH =
  'Sou desenvolvedor full stack com 2 anos de experiência na Asimov Jr., empresa júnior onde atuei como desenvolvedor web, desenvolvedor de sistemas desktop e gerente de projetos desktop. Já participei de mais de 6 projetos, incluindo sistemas web, dashboards, softwares desktop e automações com IA. Meu foco é criar produtos limpos, rápidos e úteis, que resolvem problemas reais e ajudam empresas a se destacarem. Vamos construir algo incrível juntos!';

export const NAV_LINKS = [
  { label: 'Sobre', href: '#about', action: 'scroll' as const },
  { label: 'Preço', href: '#preco', action: 'scroll' as const },
  { label: 'Projetos', href: '#projects', action: 'scroll' as const },
  { label: 'Contato', href: '#contato', action: 'scroll' as const },
];
