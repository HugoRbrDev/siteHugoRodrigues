// Todo o conteúdo textual do site fica aqui.
// Para atualizar o currículo, edite este arquivo — os componentes só cuidam do layout.

export const profile = {
  name: "Hugo Rodrigues",
  role: "Fiscal de Obras Sênior · Dados & BI",
  headline: "Economista com perfil técnico que transforma dados em decisão.",
  summary:
    "Sou fiscal de obras sênior nas obras de reparação de Brumadinho e da bacia do Paraopeba, a serviço da Vale. No campo, acompanho a execução, o cronograma e as medições — e uso a formação em Economia e o domínio de dados (SQL, Power BI, Python) para transformar o que acontece na obra em indicadores claros para a gestão.",
  location: "Minas Gerais, Brasil",
  email: "hugorbrdev@gmail.com",
  whatsapp: "5531975418774",
  phoneLabel: "(31) 97541-8774",
  linkedin: "https://www.linkedin.com/in/hugorodriguesbr/",
  github: "https://github.com/HugoRbrDev",
  // Coloque o PDF do currículo em /public/curriculo-hugo-rodrigues.pdf para ativar o botão.
  cvUrl: "/curriculo-hugo-rodrigues.pdf",
  focus: "Fiscalização de Obras · Dados & BI · Economia",
};

export const pillars = [
  {
    icon: "hardhat",
    title: "Obras",
    text: "Fiscalização de obras de infraestrutura e edificações: execução conforme projeto, cronograma físico e medições contratuais.",
  },
  {
    icon: "chart",
    title: "Negócio",
    text: "Formação em Economia: leio indicadores pelo que eles significam para receita, custo e prazo — não só pelo gráfico.",
  },
  {
    icon: "database",
    title: "Dados",
    text: "Modelagem de bancos relacionais, SQL (PostgreSQL / Supabase) e definição de KPIs a partir de dados brutos.",
  },
  {
    icon: "code",
    title: "Tecnologia",
    text: "Python, JavaScript e Flutter para automatizar a coleta e entregar painéis — sempre com versão mobile, para a equipe de campo operar tudo pelo celular.",
  },
];

// Projetos — todos com o mesmo peso; a ordem aqui é a ordem na página.
export const projects = [
  {
    id: "hidrica",
    mobile: true,
    tag: "Automação de coleta",
    title: "Gestão Hídrica — da planilha de campo ao relatório",
    summary:
      "Digitalização da leitura de poços: coleta em app (AppSheet), base estruturada no Google Sheets e relatórios gerados automaticamente com Apps Script.",
    stack: ["AppSheet", "Google Sheets", "Apps Script", "Automação"],
    cover: "baseDadosCelular",
    images: ["baseDadosCelular", "baseDados", "appsheet", "appscript"],
  },
  {
    id: "encanto",
    mobile: true,
    tag: "BI · Varejo",
    title: "Encanto — e-commerce com painel de indicadores",
    summary:
      "Loja virtual com painel administrativo próprio: banco modelado no Supabase e consultas SQL que geram ranking de clientes que mais compram, produtos mais vendidos e histórico de compra por cliente.",
    stack: ["SQL", "Supabase / PostgreSQL", "Modelagem de dados", "Flutter / Dart"],
    link: "https://www.encantolojadecosmeticos.com.br",
    linkLabel: "Ver loja no ar",
    cover: "encantoHome",
    images: ["encantoHome", "encantoProdutos", "encantoMobileHome"],
  },
  {
    id: "controlfin",
    mobile: true,
    tag: "Dashboard financeiro",
    title: "ControlFin — gestão financeira pessoal",
    summary:
      "Plataforma que consolida receitas, despesas, cartões, dívidas e carteira de investimentos em dashboards de balanço e evolução patrimonial.",
    stack: ["Python", "SQL", "Supabase", "Dashboards"],
    link: "https://control-fin-supabase.vercel.app/login",
    linkLabel: "Abrir aplicação",
    cover: "ControlFinHome1",
    images: [
      "ControlFinHome1",
      "ControlFinHome2",
      "ControlFinHome3",
      "ControlFinBalanco",
      "ControlFinCarteira",
      "ControlFinDividas",
      "ControlFinCartoes",
      "controlFinMobileLogin",
      "controlFinMobileMenu",
    ],
  },
  {
    id: "clinicas",
    mobile: true,
    tag: "Sistema + indicadores",
    title: "Control Service — gestão de clínicas",
    summary:
      "Sistema com múltiplos níveis de acesso (admin, médicos, pacientes) e módulo financeiro com visão consolidada de receitas e stakeholders.",
    stack: ["Next.js", "PostgreSQL", "Supabase", "Controle de acesso"],
    link: "https://control-service.vercel.app/",
    linkLabel: "Abrir aplicação",
    cover: "controlServiceHomeAdmin",
    images: [
      "controlServiceHomeAdmin",
      "controlServiceFinanceiro1",
      "controlServiceFinanceiro2",
      "controlServiceStakeholders",
      "controlServiceNoticias",
      "controlServiceMobileHome",
      "controlServiceMobileFinanceiro1",
      "controlServiceMobileFinanceiro2",
      "controlServiceMobileStakeholders",
      "controlServiceMobilePerfil",
    ],
  },
];

// Princípio de trabalho exibido na seção de projetos.
export const fieldFirst = {
  title: "Feito para quem está na obra",
  text: "Por atuar em obras, toda solução que desenvolvo tem duas portas de entrada: os gestores acompanham pelo computador, e a equipe de campo registra, consulta e gerencia tudo apenas pelo celular.",
};

export const experience = [
  {
    role: "Fiscal de Obras Sênior",
    company: "Sereng",
    client: "a serviço da Vale S.A.",
    period: "jun 2026 — atual",
    bullets: [
      "Fiscalização de obras de reparação a serviço da Vale, acompanhando a execução conforme projeto e especificações, o cronograma e as medições.",
      "Uso de dados técnicos de campo — escaneamento 3D, levantamentos com drone e nuvem de pontos — no acompanhamento das obras.",
      "Organização dos dados de avanço físico em indicadores para a gestão.",
    ],
  },
  {
    role: "Fiscal de Obras Sênior",
    company: "Lyon Engenharia",
    client: "a serviço da Vale S.A.",
    period: "2024 — 2026",
    bullets: [
      "Fiscalização da implantação de sistemas de abastecimento de água e reservatórios para as comunidades atingidas da bacia do Paraopeba, verificando a execução conforme projeto e especificações.",
      "Controle de cronograma e avanço físico, com indicadores de desempenho reportados à gerência.",
      "Desenvolvimento de aplicações com versão mobile para a equipe de campo registrar a instalação de redes e reservatórios, e acompanhamento pelo computador para a gerência.",
    ],
    context:
      "Sistema hídrico para os atingidos ao longo da bacia do Paraopeba; sistema hídrico da comunidade de Queima Fogo (Pompéu); reservatórios tipo taça em Brumadinho, Pompéu e Três Marias.",
  },
  {
    role: "Fiscal de Obras Pleno",
    company: "Concremat Engenharia e Tecnologia",
    client: "a serviço da Vale S.A.",
    period: "2021 — 2024",
    bullets: [
      "Fiscalização das obras de reparação de Brumadinho — creches, unidades de saúde, adutora em PEAD e urbanização — e de melhorias na Mina Córrego do Feijão.",
      "Controle do cronograma das obras e análise das medições contratuais, garantindo a integridade dos indicadores físico-financeiros reportados à Vale.",
      "Automações para consolidar dados de campo e de medição.",
    ],
    context:
      "Creches em Bela Vista, Casa Branca, Mário Campos e Parque Cachoeira; USF Casa Branca e USF Mário Campos; adutora PEAD para a comunidade do Feijão e a Mina Córrego do Feijão; ressignificação da Praça do Feijão; urbanização em Paraopeba e Caetanópolis.",
  },
  {
    role: "Auxiliar Administrativo",
    company: "Real Estrutura",
    period: "2021",
    bullets: [
      "Relatórios gerenciais para monitoramento de subcontratadas, com KPIs de desempenho e prazo.",
    ],
  },
  {
    role: "Assistente de Produção",
    company: "Sowelu",
    period: "2017 — 2021",
    bullets: [
      "Controle de custos, contas e estoque; manutenção do sistema interno e suporte técnico.",
    ],
  },
  {
    role: "Estagiário",
    company: "TechX Engenharia",
    period: "2014 — 2015",
    bullets: [
      "Relatórios e controle de planilhas das obras de expansão da rede 4G da Telefônica (Zona Oeste/RJ).",
    ],
  },
  {
    role: "Estagiário",
    company: "Folha Dourada",
    period: "2012 — 2013",
    bullets: [
      "Relatórios gerenciais, folha de pagamento, controle de estoque e cálculos financeiros em Excel.",
    ],
  },
];

export const skills = [
  {
    group: "BI & Análise",
    items: ["Power BI", "Excel avançado", "Definição de KPIs", "Dashboards", "Análise financeira"],
  },
  {
    group: "Dados & SQL",
    items: ["SQL", "PostgreSQL", "Supabase", "Modelagem relacional", "Migrations"],
  },
  {
    group: "Programação",
    items: ["Python", "JavaScript", "Flutter / Dart", "Next.js / React", "HTML & CSS"],
  },
  {
    group: "Automação & Campo",
    items: ["AppSheet", "Apps Script", "Google Sheets", "Drone & escaneamento 3D", "Nuvem de pontos"],
  },
  {
    group: "Ferramentas",
    items: ["Git", "Docker", "MS Project", "APIs REST"],
  },
];

export const education = [
  {
    title: "Business Intelligence",
    org: "PUC",
    period: "Em andamento",
    highlight: true,
  },
  {
    title: "Bacharelado em Ciências Econômicas",
    org: "Universidade Estácio",
    period: "2020 — 2025",
    highlight: true,
  },
  {
    title: "Curso.dev — programação full-stack",
    org: "Filipe Deschamps",
    period: "2025 — 2026",
    note: "JavaScript, Node.js, PostgreSQL, migrations, Docker, TDD e APIs REST.",
  },
  {
    title: "Técnico em Edificações",
    org: "Escola Técnica FASPEC",
    period: "2019 — 2021",
  },
  {
    title: "Programação em C# e Orientação a Objetos",
    org: "COTI Informática",
    period: "2012 — 2013",
  },
];

export const certificates = [
  { title: "Power BI — preparando dados para análise", org: "Fundação Bradesco", year: "2026" },
  { title: "Excel Avançado", org: "Fundação Bradesco", year: "2026" },
  { title: "MS Project — do básico ao avançado", org: "Udemy", year: "2023" },
];
