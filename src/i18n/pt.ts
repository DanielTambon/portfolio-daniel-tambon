// Português (idioma principal). Os outros idiomas seguem exatamente esta forma (tipo Dict).
// Títulos com parte em itálico são pares: [texto normal, texto em itálico].

const pt = {
  meta: {
    title: 'Daniel Tambon · Automação & IA',
    description:
      'Desenvolvedor em Salvador focado em automação e IA. Transformo processo manual em fluxo automatizado com n8n, Python e IA.',
  },

  ui: {
    skip: 'Pular para o conteúdo',
    nav: {
      home: 'Início',
      available: 'Disponível',
      menu: 'Menu',
      sections: 'Seções',
      path: '道 · O caminho',
      themeToLight: 'Mudar para o tema claro',
      themeToDark: 'Mudar para o tema escuro',
      language: 'Idioma',
    },
    preloader: 'Acendendo as lanternas',
    hero: {
      aria: 'Apresentação',
      flow: 'Fluxo',
      state: { idle: 'ativo', running: 'em execução', done: 'concluído' },
      ctaProjects: 'Ver projetos',
      ctaTalk: 'Conversar',
      cue: 'Role para entrar',
    },
    gateAbout: { jp: '門', caption: 'torii → dojo', aside: '門 · O portão' },
    about: {
      aside: '人 · A pessoa',
      photoAlt: 'Retrato de Daniel Tambon',
      whyKicker: 'Por que o Japão',
      whyTitle: ['Por que', '道?'],
      practice: 'Na prática',
    },
    cut: {
      label: 'O corte',
      tag: '斬 · zan / o corte',
      pains: ['Planilha.', 'Copia e cola.', 'Prazo esquecido.'],
      title: ['Corto o manual.', 'Fica o fluxo.'],
      lead: 'Planilha, copia e cola e prazo esquecido são desperdício. Um corte limpo, e o que sobra é o processo rodando sozinho.',
      hint: 'Role para cortar',
    },
    impact: { aside: '灯 · As lanternas', title: ['Cada lanterna,', 'um resultado.'] },
    method: { aside: '型 · Os quatro katas' },
    journey: {
      aside: '路 · O caminho',
      title: ['Cada passo', 'acendeu o próximo.'],
      now: 'agora',
      schoolKicker: 'O treino',
      schoolTitle: 'Formação',
    },
    gateDojo: { jp: '道場', caption: 'dojo', aside: '巻物 · Os pergaminhos' },
    projects: {
      title: ['Os', 'pergaminhos.'],
      lead: 'Dentro do dojo ficam os registros do treino. Aqui estão as automações que rodam todo dia em empresas reais e os sistemas que eu escrevi linha por linha.',
      count: '{a} automações · {c} projetos de código · role para o lado →',
      automations: { title: 'Automações', note: 'Fluxos reais, em produção, tirando trabalho manual da operação.' },
      code: { title: 'Código', note: 'Produtos e sistemas que eu construí do zero.' },
      kindAuto: 'Automação',
      kindCode: 'Código',
      live: 'Ver no ar',
      endLead: 'Novos pergaminhos em produção.',
      all: 'Todos no GitHub',
      shotAlt: 'Página inicial do {p}',
    },
    stack: { aside: '道具 · As ferramentas' },
    contact: {
      aside: '月 · A lua na água',
      title: ['Sua operação', 'merece um fluxo.'],
      lead: 'Quer conversar sobre automação, IA ou uma oportunidade? Me chama: o próximo processo manual que vai virar fluxo pode ser o seu.',
      whatsapp: 'Chamar no WhatsApp',
      write: 'Escrever um e-mail',
      copy: 'Copiar e-mail',
      copied: 'E-mail copiado',
      made: 'Feito em Salvador com Astro',
      top: 'Voltar ao topo',
    },
    mail: {
      title: ['Mande uma', 'mensagem.'],
      lead: 'Respondo em até um dia útil.',
      name: 'Seu nome',
      email: 'Seu e-mail',
      subject: 'Assunto',
      subjects: ['Oportunidade de trabalho', 'Projeto de automação', 'Só quero conversar'],
      message: 'Mensagem',
      placeholder: 'Conte rapidinho o processo que você quer automatizar…',
      send: 'Enviar mensagem',
      sending: 'Enviando…',
      ok: 'Mensagem enviada. Obrigado! Respondo em breve.',
      error: 'Não consegui enviar agora. Tente de novo ou use o WhatsApp.',
      close: 'Fechar',
      required: 'Preencha nome, e-mail e mensagem.',
    },
    whatsappText: 'Olá, Daniel! Vi seu portfólio.',
  },

  sections: {
    sobre: 'Sobre',
    corte: 'O corte',
    impacto: 'Impacto',
    metodo: 'Método',
    trajetoria: 'Trajetória',
    projetos: 'Projetos',
    stack: 'Stack',
    contato: 'Contato',
  },

  profile: {
    role: 'Automação & IA',
    current: 'Growth Ops @ Caffeine Army',
    tagline:
      'Transformo processo manual em fluxo automatizado com n8n, Python e IA. Quando a ferramenta pronta não resolve, eu codo a integração.',
    manifesto: 'Se a sua operação ainda depende de planilha, copia e cola e alguém lembrando de prazo, é aí que eu entro.',
    bio: [
      'Sou desenvolvedor em Salvador, focado em automação e inteligência artificial. Hoje sou estagiário de Growth Operations no time de B2C Growth da Caffeine Army, onde já entreguei mais de 10 automações.',
      'Estudo Engenharia de Software na UCSAL, participo da LAMIT, liga acadêmica de programação e inovação, e fui Top 1 entre mais de 500 alunos na formação Full Stack da Infinity School.',
    ],
    facts: [
      { k: 'Base', v: 'Salvador, BA' },
      { k: 'Agora', v: 'Growth Ops · Caffeine Army' },
      { k: 'Estudo', v: 'Eng. de Software · UCSAL' },
      { k: 'Foco', v: 'n8n · Python · IA' },
    ],
  },

  why: {
    intro:
      'Admiro a cultura japonesa, mas o motivo é mais concreto: as ideias que guiam o meu trabalho nasceram lá. 道 (dō) significa caminho. Este site é o meu.',
    items: [
      {
        title: 'Automação com toque humano',
        text: 'Em 1896, Sakichi Toyoda criou um tear que parava sozinho quando um fio arrebentava. A Toyota transformou isso em princípio: a máquina trabalha e, quando algo dá errado, para e chama uma pessoa.',
        practice: 'É o fluxo Bahn: lê 1.000+ pedidos por dia, acha a falha e chama o time no Slack.',
      },
      {
        title: 'Melhoria contínua',
        text: 'Melhorar um pouco todo dia, a partir de quem faz o trabalho. Olhar o processo, encontrar o desperdício (無駄, muda) e cortar.',
        practice: 'Toda automação minha começa assim: copia e cola é muda.',
      },
      {
        title: 'O caminho do aprendizado',
        text: 'No dojo, o aluno passa por três fases: shu, seguir a forma; ha, quebrar e adaptar; ri, criar o próprio caminho.',
        practice: 'SERPRO e Infinity foram o shu. Daten e Motoca, o ha. Na Caffeine Army, caminho para o ri.',
      },
    ],
  },

  stages: { shu: 'seguir a forma', ha: 'quebrar e adaptar', ri: 'criar o caminho' },

  metrics: [
    { prefix: 'R$ ', suffix: ' mil+', label: 'de redução de custo', source: 'Blog com IA · Caffeine Army' },
    { prefix: '', suffix: '+', label: 'pedidos lidos por dia', source: 'Fluxo Bahn · Caffeine Army' },
    { prefix: 'até ', suffix: '', label: 'licitações lidas por IA', source: 'Contra 20 a 40 por dia na mão · Daten' },
    { prefix: '', suffix: '+', label: 'automações entregues', source: 'Caffeine Army · 2026' },
    { prefix: 'Top ', suffix: '', label: 'entre 500+ alunos', source: 'Formação Full Stack · Infinity School' },
  ],

  kata: [
    {
      reading: 'muda · desperdício',
      title: 'Mapear',
      text: 'Antes de automatizar, eu entendo. Converso com quem faz o trabalho, desenho o processo como ele é de verdade e encontro o desperdício: a planilha, o copia e cola e o prazo esquecido.',
      node: { name: 'Processo atual', lines: ['entrada: planilha.xlsx', 'gargalo: copia e cola', 'risco: prazo esquecido'] },
    },
    {
      reading: 'jidoka · automação com toque humano',
      title: 'Automatizar',
      text: 'Transformo o manual em fluxo com n8n, Python e IA. Na Daten, a leitura de editais saiu de 20 a 40 por dia na mão para 200 a 500 processados pela IA.',
      node: { name: 'IA · leitura de editais', lines: ['modelo: OpenAI', 'entrada: edital.pdf', 'saída: dados estruturados'] },
      compare: { before: 'Manual', beforeValue: '20–40 / dia', after: 'Com IA', afterValue: '200–500' },
    },
    {
      reading: 'tsuna · conectar',
      title: 'Integrar',
      text: 'Quando a ferramenta pronta não resolve, eu codo a integração. APIs REST, webhooks e FastAPI para fazer Shopify, HubSpot, Slack, Trello e WhatsApp conversarem entre si.',
      node: { name: 'Webhook → API', lines: ['POST /pedidos', 'auth: token', 'retry: 3x'] },
    },
    {
      reading: 'kaizen · melhoria contínua',
      title: 'Monitorar',
      text: 'Fluxo bom avisa quando algo sai do trilho. Alertas no Slack e no WhatsApp, planilha montada sozinha e tratamento de erro para a integração nunca quebrar a operação. Cada alerta vira uma melhoria.',
      node: { name: 'Alerta · Slack', lines: ['se: falha no pedido', 'monta: planilha', 'avisa: time responsável'] },
    },
  ],

  experience: {
    caffeine: {
      role: 'Estagiário de Growth Operations',
      period: 'ago 2026 — atual',
      points: [
        'Blog com IA: automatizei o blog com inserção de IA, gerando mais de R$ 8 mil de redução de custo.',
        'Bahn: fluxo que lê mais de 1.000 pedidos por dia, identifica falhas, monta a planilha e dispara alertas no Slack.',
        'Criativos: sistema que produz criativos em escala com custo baixo, agora ganhando criação de vídeos.',
        'Fluxos em n8n com APIs e webhooks integrando Shopify, HubSpot e Slack.',
      ],
    },
    motoca: {
      role: 'Desenvolvedor Júnior · Backend',
      period: 'jun — jul 2026',
      points: [
        'Middleware em FastAPI que centraliza a integração com a API da Ituran para consultar usuários e desbloquear as motos.',
        'Endpoint que valida o CPF e, sem cadastro, consulta a base de leads da Motoca.',
        'Tratamento de erros de comunicação para que a integração nunca quebre o fluxo.',
      ],
    },
    daten: {
      role: 'Analista de Inteligência Artificial',
      period: 'set 2025 — jan 2026',
      points: [
        'Automação em que a IA lê editais de licitação em PDF e extrai os dados para o Excel: de 200 a 500 licitações, contra 20 a 40 por dia na leitura manual.',
        'Integração com Trello (tarefas automáticas) e WhatsApp (resultados e prazos).',
        'Regras de cálculo de prazo que disparam alertas quando uma licitação exige atenção.',
      ],
    },
    serpro: {
      role: 'Estagiário de Tecnologia',
      period: 'mar — set 2025',
      points: [
        'Análise de requisitos e protótipos no Figma para o Ocorrências, sistema usado por servidores públicos federais.',
        'Desenvolvimento de software, documentação técnica, testes e atendimento a clientes.',
      ],
    },
  },

  education: {
    ucsal: { title: 'Engenharia de Software', place: 'UCSAL', period: '2025 — 2028', note: 'Bacharelado em andamento' },
    infinity: { title: 'Formação Full Stack', place: 'Infinity School', period: 'Concluída', note: 'Top 1 entre 500+ alunos' },
    lamit: { title: 'LAMIT', place: 'Liga acadêmica', period: 'Membro', note: 'Programação e inovação' },
    ufba: { title: 'Engenharia da Computação', place: 'UFBA', period: '4 semestres', note: 'Transferido para a UCSAL' },
  },

  projects: {
    licitacoes: {
      title: 'Leitor de licitações com IA',
      org: 'Daten Tecnologia · 2025',
      summary: 'A IA lê o edital em PDF, extrai o que importa para o Excel, cria a tarefa no Trello e avisa os prazos no WhatsApp.',
      metric: { value: '200–500', label: 'licitações processadas' },
      flow: ['Edital PDF', 'IA', 'Excel', 'Trello', 'WhatsApp'],
    },
    bahn: {
      title: 'Bahn · monitor de pedidos',
      org: 'Caffeine Army · 2026',
      summary: 'Lê todos os pedidos do dia, encontra as falhas, monta a planilha e dispara o alerta no Slack para o time responsável.',
      metric: { value: '1.000+', label: 'pedidos por dia' },
      flow: ['Pedidos', 'Validação', 'Planilha', 'Slack'],
    },
    'blog-ia': {
      title: 'Blog com IA',
      org: 'Caffeine Army · 2026',
      summary: 'Automação do blog da empresa com inserção de IA no processo de produção dos conteúdos.',
      metric: { value: 'R$ 8 mil+', label: 'de redução de custo' },
      flow: ['Conteúdo', 'IA', 'Blog'],
    },
    criativos: {
      title: 'Criativos em escala',
      org: 'Caffeine Army · 2026',
      summary: 'Sistema que produz criativos em escala com custo baixo e que está ganhando a função de criação de vídeos.',
      metric: { value: 'Escala', label: 'com custo baixo' },
      flow: ['Entrada', 'IA', 'Criativos', 'Vídeos'],
    },
    ituran: {
      title: 'Middleware Ituran',
      org: 'Motoca · 2026',
      summary: 'Middleware em FastAPI que consulta o usuário pelo CPF, cai para a base de leads quando não há cadastro e libera o desbloqueio da moto.',
      metric: { value: 'FastAPI', label: 'integração resiliente' },
      flow: ['CPF', 'FastAPI', 'Ituran API', 'Desbloqueio'],
    },
    labvivo: {
      title: 'LabVivo',
      org: 'Hackathon · 2026',
      summary: 'Uso consciente do celular na escola: o professor monta um roteiro de momentos e decide, em tempo real, quando o celular descansa e quando vira laboratório, com tutor de IA.',
    },
    'controle-gastos': {
      title: 'Controle de Gastos',
      org: 'Desafio técnico · 2026',
      summary: 'Sistema full stack de gastos residenciais: pessoas, receitas, despesas e totais individuais e gerais, com API REST desacoplada.',
    },
    'email-marketing': {
      title: 'Automação de Email Marketing',
      org: 'Projeto pessoal · 2025',
      summary: 'Campanhas com listas, campos dinâmicos, agendamento, disparo em massa e relatórios.',
    },
    lucynara: {
      title: 'Lucynara Tambon Advocacia',
      org: 'Freelance · 2025',
      summary: 'Site institucional para escritório de advocacia, responsivo e com formulário de contato.',
    },
  },

  stack: {
    groups: {
      auto: 'Automação & IA',
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Dados',
      tools: 'Ferramentas',
    },
    marks: {
      auto: 'jidō · sozinho',
      backend: 'ura · o que não se vê',
      frontend: 'omote · o que se vê',
      data: 'kura · o armazém',
      tools: 'dōgu · ferramentas',
    },
    names: { prompt: 'Prompt Eng.', apis: 'APIs REST' },
  },
};

export default pt;
export type Dict = typeof pt;
