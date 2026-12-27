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
  phone: '(17) 99719-7078',
  phoneSp: '(11) 9 7318-8870',
  whatsapp: '5517997197078',
  email: 'contato@maistalent.com.br',
  address: 'Av. Dr. Nelson D\'Ávila, 1.451 – Sala 1203, Centro – São José do Rio Preto/SP',
  cep: '15015-210',
  cnpj: '25.057.833/0001-97',
  logo: logoMaiTalent,
  favicon,
  social: {
    linkedin: 'https://www.linkedin.com/company/maistalent/',
    facebook: 'https://www.facebook.com/maistalentbrasil',
    instagram: 'https://www.instagram.com/maistalentconsultoria',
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
        'Retenção de talentos',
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
    {
      id: 'teste-vocacional',
      title: 'Teste Vocacional',
      shortTitle: 'Teste Vocacional',
      slug: 'teste-vocacional',
      description:
        'Um teste vocacional é uma ferramenta projetada para ajudar indivíduos a identificar carreiras ou campos de estudo que se alinhem com seus interesses, habilidades, valores e personalidades.',
      image: img3,
      features: [
        'Autoconhecimento de habilidades, interesses e valores',
        'Exploração de carreiras alinhadas ao perfil',
        'Tomada de decisão mais informada',
        'Planejamento educacional e de carreira',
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
    { value: '18', label: 'Anos de experiência' },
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
  /* Conteúdo transcrevido do site original
     (maistalent.com.br/mentoria-de-carreira/ e /em-busca-de-recolocacao/) */
  mentoria: {
    sections: [
      {
        title: 'O que é Coaching ?',
        blocks: [
          { kind: 'p', text: 'Coaching é a maior e melhor metodologia de desenvolvimento e capacitação humana existente na atualidade.' },
          { kind: 'p', text: 'É um mix de recursos que utiliza técnicas, ferramentas e conhecimentos de diversas ciências como a administração, gestão de pessoas, psicologia, neurociência, recursos humanos, planejamento estratégico, entre outras visando à conquista de grandes e efetivos resultados em qualquer contexto, seja pessoal, profissional, social, familiar, espiritual ou financeiro. Trata-se de um processo que produz mudanças positivas e duradouras em um curto espaço de tempo de forma efetiva e acelerada.\nCoaching significa tirar um indivíduo de seu estado atual e levá-lo ao estado desejado de forma rápida e satisfatória.' },
          { kind: 'p', text: 'O processo de Coaching é uma oportunidade de visualização clara dos pontos individuais, de aumento da autoconfiança, de quebrar barreiras de limitação, para que as pessoas possam conhecer e atingir seu potencial máximo e alcançar suas metas de forma objetiva e, principalmente, assertiva.\nConduzido de maneira confidencial, o processo de Coaching é realizado através das chamadas sessões, onde um profissional chamado Coach tem a função de estimular, apoiar e despertar em seu cliente, também conhecido como “coachee”, o seu potencial infinito para que este conquiste tudo o que deseja.' },
          { kind: 'quote', text: '“A essência do coaching é ajudar a pessoa a mudar orientando-a a caminhar em uma nova direção em busca de resultados rápido.”' },
          { kind: 'p', text: 'O coaching é sobre tudo aprender com as experiências, liberar o potencial e maximizar a sua performance e, ainda, superar obstáculos com elegância e sabedoria. É também sobre produzir mais e trabalhar menos e ajudar a pessoa a realizar além do que ela pensa que pode.' },
          { kind: 'p', text: 'Você sabe o que é coaching? Se não, pode estar perdendo boas oportunidades.' },
          { kind: 'p', text: 'Coaching é uma palavra que vem se tornando cada vez mais presente quando o assunto é carreira ou gestão empresarial.' },
          { kind: 'p', text: 'A definição de coaching é literalmente treinamento, mas quando falamos em coaching estamos falando em uma metodologia que tem como objetivo ajudar a uma pessoa ou grupo de pessoas a realizarem uma mudança da maneira que ela quer e em direção ao objetivo que ela quiser.' },
          { kind: 'p', text: 'Se você ainda não sabe exatamente o que é coaching e quais suas metodologias, podemos traçar uma primeira definição como sendo um treinamento que leva a uma mudança de posicionamento em estratégias pessoais para se alcançar as mais variadas metas possíveis.' },
        ],
      },
      {
        title: 'Como funciona o coaching',
        blocks: [
          { kind: 'p', text: 'O treinamento em coaching ajuda pessoas e empresas a se desenvolverem de forma mais rápida e eficiente produzindo resultados mais satisfatórios e imediatos.' },
          { kind: 'p', text: 'A atividade de coaching trabalhada através da aplicação de um conjunto de técnicas próprias apoiadas por habilidades específicas e competências, além de padrões e princípios éticos fundamentais.' },
          { kind: 'p', text: 'Coaching é algo mais focado no desenvolvimento do indivíduo e suas expertises. Ele visa contribuir para o aperfeiçoamento do aprendizado e amadurecimento emocional, tendo reflexos em diversas dimensões, como a melhoria dos processos decisórios, planejamento estratégico, designação de tarefas, entre outras.' },
          { kind: 'p', text: 'A função do Coaching é ajudar as pessoas a mudarem na maneira que elas querem, ajudando-as a caminhar na direção do que elas querem ir. O coaching apoia a pessoa em todos os níveis do processo de tornar-se quem ela quer ser e ser o melhor que ela pode.' },
        ],
      },
      {
        title: 'Os tipos de Coaching',
        blocks: [
          { kind: 'p', text: 'Podemos dividir o coaching em duas áreas, com objetivos bem diferenciados e metodologias próprias, a do Coaching Profissional e Coaching Pessoal.' },
          { kind: 'p', text: 'O Coaching Pessoal é um processo focado em promover mudanças no âmbito da pessoa. É um processo indicado para pessoas que querem promover mudanças de hábito e comportamentos que possam estar limitando o desenvolvimento e aprimoramento do indivíduo em diversas áreas, tanto a pessoal quanto a empresarial.' },
          { kind: 'p', text: 'Já o Coaching Profissional é um processo onde o foco é a mudança na empresa ou em um grupo de colaboradores. O processo se desenvolve com um profissional de coaching, que aplicando técnicas, metodologia e ferramentas de coaching.' },
        ],
      },
      {
        title: 'Qual é a função do Coach',
        blocks: [
          { kind: 'p', text: 'A função do coach atualmente é orientar as pessoas para que aprendam por si mesmo. Fornecer as armas para que se tornem desbravadoras do próprio desenvolvimento e isso é a essência do empreendedorismo.' },
          { kind: 'p', text: 'Ensinar as pessoas a extrair lições certas de suas experiências, a encontrar outras pessoas que possam ajudá-las e a obter seu próprio feedback e informações.' },
          { kind: 'p', text: 'O coaching é mais uma ferramenta que o profissional possui para apoia-lo em sua luta pelo sucesso pessoal e empresarial. Em um cenário cada vez mais competitivo o coaching pode fazer a diferença.' },
        ],
      },
      {
        title: 'Benefícios de Contratar um Coach',
        blocks: [
          { kind: 'p', text: 'O Coaching, é o método mais eficaz de desenvolvimento humano, os benefícios são inúmeros, tanto no âmbito pessoal como no profissional.' },
          { kind: 'p', text: 'As sessões tem como finalidade criar um método de autorreflexão, autoconhecimento, e autodesenvolvimento da pessoa envolvida no processo.' },
          { kind: 'p', text: 'As ferramentas utilizadas no Coaching foram desenvolvidas através de ciências como:\nAdministração, Filosofia, Sociologia, Psicologia, Antropologia, entre outras, que juntas proporcionam o aprimoramento de habilidades e capacidades que visam o despertar do potencial humano.' },
          { kind: 'p', text: 'O Coaching profissional traz muitos benefícios importantes: novas perspectivas sobre desafios pessoais, melhoria da habilidade na tomada de decisões, aumento da eficácia interpessoal e aumenta da confiança e melhora significativa na produtividade e satisfação na vida pessoal, no trabalho e no alcance de objetivos importantes.' },
          { kind: 'p', text: '1- Aumento da Produtividade\nO Coaching profissional maximiza o potencial e, portanto, desbloqueia fontes latentes de produtividade.\nEstatísticas:' },
          { kind: 'ul', items: [
            '70% de aumento da produtividade na Performance do Trabalho',
            '61% de aumento da produtividade no Gerenciamento dos Negócios',
            '57% de aumento da produtividade no Gerenciamento de Equipes',
            '51% de aumento da produtividade na Eficácia de Equipes',
          ] },
          { kind: 'p', text: '2- Pessoas Positivas\nO desenvolvimento da auto-confiança dos profissionais para enfrentar desafios é fundamental para atender às demandas organizacionais. Estatísticas:' },
          { kind: 'ul', items: [
            '80% de aumento da Confiança Pessoal',
            '73% de aumento da Qualidade dos Relacionamentos',
            '72% de aumento das Competências de Comunicação',
            '67% de aumento do Equilíbrio Trabalho / Vida Pessoal',
          ] },
        ],
      },
      {
        title: 'Benefícios para o cliente',
        blocks: [
          { kind: 'ul', items: [
            'Fortalecimento do autoconhecimento pessoal',
            'Fortalecimento das competências profissionais',
            'Fortalecimento das habilidades inter-pessoais',
            'Resolução de conflitos',
            'Superação de bloqueios',
            'Desenvolvimento da flexibilidade',
            'Estímulo à criatividade',
            'Aumento da autoconfiança',
            'Aumento da eficiência em se comunicar',
            'Melhora da qualidade dos relacionamentos',
            'Maximização da administração do tempo',
            'Maximização dos investimentos e do patrimônio pessoal',
            'Desenvolvimento da capacidade de decisão',
            'Desenvolvimento da imagem e marketing pessoal',
            'Obtenção de alto desempenho em tudo o que faz',
            'Aumento da qualidade de vida',
            'Aumento da produtividade',
          ] },
        ],
      },
      {
        title: 'Benefícios para a Empresa',
        blocks: [
          { kind: 'ul', items: [
            'Evidência do comprometimento da empresa em desenvolver seu pessoal',
            'Investimento seguro em alto desempenho',
            'Melhora substancial do trabalho da equipe',
            'Manutenção dos profissionais chave gerando: 1. economia em retreinamento 2. manutenção de talentos 3. aumento na produtividade',
            'Construção de relacionamentos confiáveis',
            'Fortalecimento das competências de liderança',
            'Elevação da auto-confiança da equipe',
            'Desenvolvimento da iniciativa e comunicação',
            'Elevação da capacidade de lidar com adversidades',
            'Alinhamento com as estratégias da empresa',
            'Aumento da produtividade',
            'Aumento dos resultados desejados',
          ] },
        ],
      },
      {
        title: 'Clientes satisfeitos',
        blocks: [
          { kind: 'p', text: 'Praticamente todas as empresas e indivíduos que contratam um Coach está satisfeito.' },
          { kind: 'p', text: 'Estatísticas:' },
          { kind: 'ul', items: [
            '99% Satisfeitos ou Bastante Satisfeitos com todo o processo',
            '96% Repetiria o processo',
          ] },
          { kind: 'p', text: 'Fonte: ICF (International Coach Federation) Global Coaching Client Study encomendado pela ICF mas conduzido de forma independente pela PricewaterhouseCoopers.' },
          { kind: 'p', text: 'Maiores informações visite o site da ICF (International Coach Federation)' },
        ],
      },
      {
        title: 'Especialidades',
        blocks: [
          { kind: 'ul', items: [
            'COACHING DE CARREIRA',
            'COACHING PESSOAL',
            'COACHING DE RELACIONAMENTO',
            'COACHING COMPORTMENTAL',
          ] },
        ],
      },
    ],
    cta: 'Entre em contato. Teremos o maior prazer em atende-lo!',
  },
  recolocacao: {
    title: 'Processo de Recolocação Profissional: da qualificação do currículo ao resultado de carreira',
    intro: [
      'Neste processo vou te direcionar de maneira rápida e assertiva, como se recolocar frente ao mercado de trabalho.',
      'Iremos elaborar um plano personalizado para você, de acordo com o seu momento, necessidades e objetivos com a sua carreira alinhada com seu propósito de vida, com isso também iria te beneficiar da transferência de conhecimento e experiência de carreira que adquiri ao logo desses anos em minha jornada, já vivi muitas de suas dores no momento e que irá te apresentar técnicas, ferramentas e estratégias para transformar seu objetivo de carreira em resultado.',
      'Com a minha experiência de +14 anos em desenvolvimento de carreiras e pessoas no mundo corporativo de RH em empresas de diferentes portes, com referência em tudo o que desenvolvi de alto impacto no desenvolvimento da carreira com diversos profissionais, irei te apresentar um método que funcionou comigo e também irá funcionar com você!',
    ],
    stepsTitle: 'Passo a passo do processo:',
    steps: [
      'Fase 1 – Conhecendo o perfil do profissional – Quem é você?',
      'Fase 2 – Aprofundamento na história de vida e carreira / Revisão de currículo e linkedin',
      'Fase 3 – Definição de objetivo profissional / entender as satisfações e Insatisfações profissionais',
      'Fase 4 – Simulação de Entrevista & Histórico das realizações',
      'Fase 5 – Aplicação de Tetess comportamentais e Psicológicos.',
      'Fase 6 – Identificar talentos e crenças limitantes / Interação com o mercado de trabalho.',
      'Fase 7 – Expansão da consciência e conexão com o processo – sugestão de leituras.',
      'Fase 8 – Prática com fundamentação na Neurociência e PNL.',
      'Fase 9 – Reconhecendo suas potencialidades / Alinhamento de estratégia / Apoio com a tomada de decisão.',
      'Fase 10 – Fechamento do processo / Insights / feedbacks.',
    ],
    successTitle: 'O seu sucesso é nosso sucesso!',
    testimonialsTitle: 'Depoimentos de nossos clientes',
    testimonials: [
      {
        quote: '”A primeira mudança que o processo me trouxe, foi a redescoberta de meu verdadeiro “EU”. Redescobri as minhas qualidades e aptidões que nem imaginava ter!\n\nAntes, eu sentia muita insegurança e conseguia visualizar somente as minhas fraquezas e não acreditava na minha própria capacidade de vencer.\n\nLogo de inicio, já fui me sentindo liberta da insegurança, incerteza, do medo…\n\nComecei a me sentir mais alegre, bonita! Eu não tinha prazer nem de me arrumar no dia a dia porque me sentia feia, não me via atraente.\n\nCom o processo, isso tudo foi banido de minha vida, me transformei em uma nova e verdadeira mulher, onde pude exalar minha verdadeira essência feminina, competente e confiante que me tornei!\n\nNo aspecto profissional, eu consegui enxergar minhas fraquezas de sempre me omitir, me calar e ser muitas vezes submissa. Hoje, sei me expressar, me fazer ser notada e principalmente lidar com o trabalho em equipe e tomar decisões.\n\nConsigo planejar e executar estratégias e principalmente a dizer “NÃO” quando deve ser dito de uma forma natural e sutil.\n\nTodo esse processo me trouxe uma luz interna e que refletiu externamente onde pessoas mais próximas, como familiares e amigos, puderam notar essa diferença de paz, felicidade completa que pude alcançar.\n\nO mais importante de todo o processo, foi que eu encontrei a paz, pude fazer as pazes comigo mesma onde me levou a paz interior…\n\nTrouxe-me a luz na sombra que eu vivia, a tranquilidade para minha mente, o sorriso estampado em meu rosto.\n\nE com todos esses ensinamento de antes de querer qualquer coisa, estar bem comigo em primeiro lugar, assim consegui meu emprego, “estou recolocada” realizada e feliz!\n\nObrigada a Mais Talent Consultoria pelo apoio e dedicação.',
        author: 'Eva Cristina da Silva Lopes Pereira',
        role: 'Analista de Suporte Técnico em Departamento Pessoal',
      },
      {
        quote: '”A proposta para participar do processo de Recolocação surgiu em uma fase de total mudança a qual eu estava passando. Através de um processo seletivo eu tive a oportunidade de conhecer o trabalho de recolocação e o que mais me chamou a atenção e me incentivou a participar foi a oportunidade que eu teria de rever todo o meu histórico profissional e entender até onde eu ainda poderia chegar.\n\nA minha recolocação foi ágil e logo nas primeiras sessões eu tive a oportunidade de iniciar na empresa a qual eu atuo nos dias de hoje.\n\nO processo foi além do esperado pois, além da recolocação a cada sesão eu podia compreender diversos acontecimentos do meu dia-a-dia profissional e também pessoal. Todas essas situações eram analisadas e ao final de cada seção era possível entender os motivos e quais as melhorias poderiam ser tomadas em situações futuras.\n\nAtravés de cada atividade que me era designada eu poderia desenvolver uma etapa de minha carreira profissional e quais as falhas e acertos que eu estava tendo neste processo de desenvolvimento.\n\nEu só tenho a agradecer toda dedicação desde o início do processo e todo ensinamento que me fez compreender e entender que nossa carreira precisa de atenção e que com a ajuda de uma excelente profissional nós conseguimos sempre aprender com nossas falhas e transforma-las sempre em melhorias.',
        author: 'Karine Salti Coutinho',
        role: 'Analista de RH',
      },
      {
        quote: '”Tenho muito o que falar desse processo, pois me ajudou muito. Melhorou minha parte profissional e pessoal. A cada sessão que passava me dedicava mais e com isso meus problemas ficaram menores que minha motivação. E estou até hoje com a mesma disposição e esforço de quando eu fazia as sessões, foi uma grande oportunidade e agradeço muito pela experiência.',
        author: 'Patrício Galhardo Oliveira',
        role: 'Analista de Marketing',
      },
      {
        quote: '”Após a minha primeira experiência como desempregado depois de 17 anos de mercado, me senti perdido e, realmente sem saber como agir, procurei a Liriani e a consultoria especializada em recolocação. Liguei para ela assim que soube que eu iria ser dispensado da empresa. A minha primeira reação foi pressioná-la para me recolocar o mais breve possível. Eu queria que ela me mandasse o maior número de vagas no meu tempo. Enfim, aceitei o processo de recolocação e, aos poucos fui entendendo que a Mais Talent não é uma empresa de busca de vagas e, sim uma empresa que está preocupada em nos tornar pessoas e profissionais melhores e mais preparados para o mercado de trabalho e para a vida pessoal. As mudanças são incomensuráveis, minha forma de ver as minhas atitudes mudaram completamente, consegui organizar as minhas ideias e chegar na conclusão do que eu deveria mudar para alcançar o sucesso novamente, estar preparado para performar adequadamente nas entrevistas. E consegui, em menos de 2 meses já estou recolocado, recebi “n” contatos de empresas para entrevistas e depois de muita técnica não me deixei levar pelo desespero. Agradeço imensamente a Mais Talent representada aqui pela Liriani por todo o suporte nesse período.',
        author: 'Tiago Alves Ferreira',
        role: 'Gestor de Operações',
      },
    ],
  },
  /* Conteúdo transcrevido do site original
     (maistalent.com.br/etapas-do-projeto/ e /contratamos-talentos/) */
  etapasProjeto: {
    caption: 'Veja todas as fases',
    highlights: [
      { title: 'Mapeamento de perfil', text: 'Identificação do perfil profissiográfico do cargo.' },
      { title: 'Divulgação e Triagem dos currículos dentro do perfil', text: 'Identificação do potenciais dos candidatos ao cargo requerido.' },
      { title: 'Seleção / Entrevistas', text: 'Entrevistas com os candidatos mais adequado para o cargo.' },
      { title: 'Indicação dos Candidatos ao Cliente', text: 'Entrevistas com o cliente.' },
    ],
    steps: [
      {
        title: 'Primeira Etapa: Mapeamento de perfil',
        paragraphs: [
          'Descrever o perfil baseando em informações dada pelo gestor da vagas para identificar quais as competências e habilidades necessárias para posição requerida.',
          'Somente com o “MAPEAMENTO DE PERFIL” será possível realizar uma seleção alinhada com os valores e expectativa da empresa, garantindo sucesso na contratação.',
        ],
      },
      {
        title: 'Segunda Etapa: Divulgação e Triagem dos currículos dentro do perfil',
        paragraphs: [
          'Realizar divulgação da vaga por meios de comunicação, realizar a triagem prévia e abordagem dos candidatos que melhor atende a necessidade de vaga.',
        ],
      },
      {
        title: 'Terceira Etapa: Seleção / Entrevistas',
        paragraphs: [
          'Identificar talentos com potencial para fazer a diferença na organização, com perfil adequado que melhor se enquadra à cultura e os requisitos técnicos e comportamentais do cargo.',
        ],
      },
      {
        title: 'Quarta Etapa: Indicação dos Candidatos ao Cliente',
        paragraphs: [
          'Apresentar candidatos que esteja comprometido com a filosofia da empresa, garantido um profissionais que traga resultado lucrativos.',
          'Tendo como preocupação a adaptabilidade do profissional no período inicial de sua carreira dentro da companhia.',
        ],
      },
    ],
    cta: 'Lembre-se. Estamos sempre à disposição. Fale conosco quando desejar!',
    ctaButton: 'Contato',
  },
} as const;

export type Service = (typeof site.services)[number];
export type Testimonial = (typeof site.testimonials)[number];
export type ContentBlock = (typeof site.mentoria.sections)[number]['blocks'][number];
