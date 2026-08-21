import logoMaiTalent from '@/assets/site/logo-maistalent.png';
import favicon from '@/assets/site/favicon.png';
import bgSobreNos from '@/assets/site/bg-sobre-nos.jpg';
import bgServicos from '@/assets/site/bg-servicos-1.jpg';
import bgCoaching from '@/assets/site/bg-coaching.jpg';
import careerBg from '@/assets/site/career-bg.jpg';
import callHome from '@/assets/site/call-home.jpg';
import consultoriaContato from '@/assets/site/consultoria-rio-preto-contato.jpg';
import consultoriaFases from '@/assets/site/consultoria-rio-preto-fases.jpg';
import estatisticas from '@/assets/site/estatisticas-consultoria.jpg';
import recolocacao from '@/assets/site/recolocacao-mercado-de-trabalho.jpg';
import puzzle from '@/assets/site/puzzle.png';
import assessment from '@/assets/site/assessment.jpg';
import coachingExecutivo from '@/assets/site/coaching-executivo.jpg';
import diagnostico from '@/assets/site/diagnostico-organizacional.jpg';
import gestaoCarreira from '@/assets/site/gestao-carreira-sucessao.jpg';
import implantacaoPoliticas from '@/assets/site/implantacao-politicas-rh.jpg';
import premioDestaque from '@/assets/site/premio-destaque.jpg';
import recrutamento from '@/assets/site/recrutamento-selecao.jpg';
import treinamento from '@/assets/site/treinamento-desenvolvimento.jpg';
import recolocacaoTrabalho from '@/assets/site/recolocacao-mercado-trabalho.jpg';
import primeiraFase from '@/assets/site/primeira-fase-da-consultoria.png';
import segundaFase from '@/assets/site/segunda-fase-da-consultoria.png';
import terceiraFase from '@/assets/site/terceira-fase-da-consultoria.png';
import quartaFase from '@/assets/site/quarta-fase-da-consultoria.png';
import img1 from '@/assets/site/img1.jpg';
import img3 from '@/assets/site/img3.jpg';
import img53 from '@/assets/site/img53.jpg';

export const site = {
  name: 'Mais Talent',
  tagline: 'Consultoria Especializada em Gestão de Pessoas',
  phone: '(17) 3235-5566',
  whatsapp: '5517999727295',
  email: 'contato@maistalent.com.br',
  address: 'Av. Dr. Nelson D\'Ávila, 1.451 – Sala 1203, Centro – São José do Rio Preto/SP',
  cep: '15015-210',
  cnpj: '25.057.833/0001-97',
  logo: logoMaiTalent,
  favicon,
  social: {
    linkedin: 'https://www.linkedin.com/company/maistalent/',
    facebook: 'https://www.facebook.com/maistalentbrasil',
    instagram: 'https://www.instagram.com/maistalentbrasil/',
  },
  backgrounds: {
    sobreNos: bgSobreNos,
    servicos: bgServicos,
    coaching: bgCoaching,
    career: careerBg,
    callHome,
    consultoriaContato,
    consultoriaFases,
    estatisticas,
    recolocacao,
    puzzle,
  },
  services: [
    {
      id: 'assessments',
      title: 'Assessments',
      shortTitle: 'Assessment',
      slug: 'assessments',
      description: 'Análise detalhada do perfil comportamental e competências dos colaboradores para apoiar decisões de gestão de pessoas.',
      image: assessment,
      features: [
        'Assessment de liderança',
        'Avaliação de potencial',
        'Diagnóstico de equipes',
        'Relatórios detalhados',
      ],
    },
    {
      id: 'coaching',
      title: 'Coaching Executivo e Life',
      shortTitle: 'Coaching',
      slug: 'coaching-executivo-e-life',
      description: 'Processo de desenvolvimento pessoal e profissional com foco em resultados, autoconhecimento e alcance de metas.',
      image: coachingExecutivo,
      features: [
        'Coaching executivo',
        'Coaching de carreira',
        'Coaching de vida',
        'Sessões individuais e grupais',
      ],
    },
    {
      id: 'diagnostico',
      title: 'Diagnóstico Organizacional e Pesquisa de Clima',
      shortTitle: 'Diagnóstico',
      slug: 'diagnostico-organizacional-pesquisa-de-clima',
      description: 'Mapeamento completo do clima organizacional para identificar pontos fortes e oportunidades de melhoria.',
      image: diagnostico,
      features: [
        'Pesquisa de clima',
        'Pesquisa de satisfação',
        'Análise de engajamento',
        'Plano de ação',
      ],
    },
    {
      id: 'gestao-carreira',
      title: 'Gestão de Carreira e Sucessão',
      shortTitle: 'Gestão de Carreira',
      slug: 'gestao-de-carreira-e-sucessao',
      description: 'Planejamento estratégico de carreiras e sucessão para garantir continuidade e desenvolvimento de talentos.',
      image: gestaoCarreira,
      features: [
        'Planos de carreira',
        'Quadro de sucessão',
        'Desenvolvimento de talentos',
        'Retenção de高手',
      ],
    },
    {
      id: 'implantacao-politicas',
      title: 'Implantação de Políticas de RH',
      shortTitle: 'Políticas de RH',
      slug: 'implantacao-politicas-de-rh',
      description: 'Criação e implementação de políticas e processos de RH alinhados à estratégia do negócio.',
      image: implantacaoPoliticas,
      features: [
        'Manual de políticas',
        'Processos de RH',
        'Compliance trabalhista',
        'Melhores práticas',
      ],
    },
    {
      id: 'premio-destaque',
      title: 'Prêmio Destaque',
      shortTitle: 'Prêmio Destaque',
      slug: 'premio-destaque',
      description: 'Programa de reconhecimento que valoriza os profissionais e equipes que fazem a diferença na organização.',
      image: premioDestaque,
      features: [
        'Critérios de avaliação',
        'Cerimônia de premiação',
        'Comunicação interna',
        'Engajamento',
      ],
    },
    {
      id: 'recolocacao',
      title: 'Recolocação no Mercado de Trabalho',
      shortTitle: 'Recolocação',
      slug: 'recolocacao-no-mercado-de-trabalho',
      description: 'Apoio completo para profissionais em transição de carreira, desde a preparação até a inserção no mercado.',
      image: recolocacaoTrabalho,
      features: [
        'Revisão de currículo',
        'Preparação para entrevistas',
        'Assessoria profissional',
        'Networking estratégico',
      ],
    },
    {
      id: 'recrutamento',
      title: 'Recrutamento e Seleção',
      shortTitle: 'Recrutamento',
      slug: 'recrutamento-e-selecao',
      description: 'Processo completo de atração e seleção de talentos com foco no perfil ideal para cada posição.',
      image: recrutamento,
      features: [
        'Análise de perfil',
        'Prospecção ativa',
        'Entrevistas técnicas',
        'Testes comportamentais',
      ],
    },
    {
      id: 'treinamento',
      title: 'Treinamento e Desenvolvimento',
      shortTitle: 'Treinamento',
      slug: 'treinamento-e-desenvolvimento',
      description: 'Programas de capacitação sob medida para elevar o nível técnico e comportamental das equipes.',
      image: treinamento,
      features: [
        'Treinamentos in company',
        'Workshops',
        'Desenvolvimento de competências',
        'Mentoria',
      ],
    },
  ],
  testimonials: [
    {
      quote: 'A Mais Talent transformou nossa gestão de pessoas. O resultado foi uma equipe mais engajada e produtiva.',
      author: 'RH Diretor',
      company: 'Empresa Parceira',
    },
    {
      quote: 'O processo de recolocação foi fundamental para minha recolocação profissional.',
      author: 'Profissional Recolocado',
      company: 'Setor de Tecnologia',
    },
    {
      quote: 'Excelência em cada etapa do projeto. Superaram nossas expectativas.',
      author: 'Gerente de RH',
      company: 'Indústria Alimentícia',
    },
  ],
  phases: [
    { number: 1, title: 'Diagnóstico', description: 'Análise completa da organização e identificação de necessidades.', image: primeiraFase },
    { number: 2, title: 'Planejamento', description: 'Definição de estratégias e cronograma de ações.', image: segundaFase },
    { number: 3, title: 'Execução', description: 'Implementação das soluções e acompanhamento.', image: terceiraFase },
    { number: 4, title: 'Avaliação', description: 'Medição de resultados e ajustes contínuos.', image: quartaFase },
  ],
  statistics: [
    { value: '98%', label: 'Clientes satisfeitos' },
    { value: '15+', label: 'Anos de experiência' },
    { value: '500+', label: 'Projetos entregues' },
    { value: '10k+', label: 'Profissionais atendidos' },
  ],
  clients: [
    { name: 'Cliente 1', image: img1 },
    { name: 'Cliente 2', image: img3 },
    { name: 'Cliente 3', image: img53 },
  ],
  about: {
    title: 'Sobre a Mais Talent',
    subtitle: 'Construindo carreiras e transformando organizações desde 2009',
    mission: 'Ajudar organizações e profissionais a alcançarem seu máximo potencial através de soluções personalizadas em gestão de pessoas.',
    vision: 'Ser referência nacional em consultoria de RH, reconhecida pela excelência e impacto positivo nas organizações.',
    values: [
      'Excelência em cada entregas',
      'Ética e transparência',
      'Foco no resultado',
      'Inovação contínua',
      'Relacionamento de longo prazo',
    ],
    history: [
      { year: '2009', text: 'Fundação da Mais Talent em São José do Rio Preto.' },
      { year: '2012', text: 'Expansão dos serviços para toda a região de São José do Rio Preto.' },
      { year: '2015', text: 'Consolidação como referência em consultoria de RH no interior paulista.' },
      { year: '2020', text: 'Adaptação para o novo modelo de trabalho e consultoria digital.' },
      { year: '2024', text: 'Novos produtos e parcerias estratégicas no mercado nacional.' },
    ],
  },
} as const;

export type Service = (typeof site.services)[number];
export type Testimonial = (typeof site.testimonials)[number];
