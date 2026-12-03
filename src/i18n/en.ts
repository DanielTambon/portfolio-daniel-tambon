import type { Dict } from './pt';

const en: Dict = {
  meta: {
    title: 'Daniel Tambon · Automation & AI',
    description:
      'Developer from Salvador, Brazil, focused on automation and AI. I turn manual processes into automated flows with n8n, Python and AI.',
  },

  ui: {
    skip: 'Skip to content',
    nav: {
      home: 'Home',
      available: 'Available',
      menu: 'Menu',
      sections: 'Sections',
      path: '道 · The path',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      language: 'Language',
    },
    preloader: 'Lighting the lanterns',
    hero: {
      aria: 'Introduction',
      flow: 'Flow',
      state: { idle: 'active', running: 'running', done: 'done' },
      ctaProjects: 'See projects',
      ctaTalk: "Let's talk",
      cue: 'Scroll to enter',
    },
    gateAbout: { jp: '門', caption: 'torii → dojo', aside: '門 · The gate' },
    about: {
      aside: '人 · The person',
      photoAlt: 'Portrait of Daniel Tambon',
      whyKicker: 'Why Japan',
      whyTitle: ['Why', '道?'],
      practice: 'In practice',
    },
    cut: {
      label: 'The cut',
      tag: '斬 · zan / the cut',
      pains: ['Spreadsheets.', 'Copy and paste.', 'Missed deadlines.'],
      title: ['I cut the manual.', 'The flow remains.'],
      lead: 'Spreadsheets, copy and paste and forgotten deadlines are waste. One clean cut, and what is left is the process running by itself.',
      hint: 'Scroll to cut',
    },
    impact: { aside: '灯 · The lanterns', title: ['Every lantern,', 'a result.'] },
    method: { aside: '型 · The four katas' },
    journey: {
      aside: '路 · The path',
      title: ['Every step', 'lit the next one.'],
      now: 'now',
      schoolKicker: 'The training',
      schoolTitle: 'Education',
    },
    gateDojo: { jp: '道場', caption: 'dojo', aside: '巻物 · The scrolls' },
    projects: {
      title: ['The', 'scrolls.'],
      lead: 'Inside the dojo live the records of training. Here are the automations that run every day at real companies, and the systems I wrote line by line.',
      count: '{a} automations · {c} code projects · scroll sideways →',
      automations: { title: 'Automations', note: 'Real flows in production, taking manual work off the operation.' },
      code: { title: 'Code', note: 'Products and systems I built from scratch.' },
      kindAuto: 'Automation',
      kindCode: 'Code',
      live: 'Live site',
      endLead: 'New scrolls in progress.',
      all: 'Everything on GitHub',
      shotAlt: 'Home page of {p}',
    },
    stack: { aside: '道具 · The tools' },
    contact: {
      aside: '月 · The moon on the water',
      title: ['Your operation', 'deserves a flow.'],
      lead: 'Want to talk about automation, AI or an opportunity? Reach out: the next manual process that becomes a flow could be yours.',
      whatsapp: 'Message on WhatsApp',
      write: 'Write an email',
      copy: 'Copy email',
      copied: 'Email copied',
      made: 'Made in Salvador with Astro',
      top: 'Back to top',
    },
    mail: {
      title: ['Send a', 'message.'],
      lead: 'I reply within one business day.',
      name: 'Your name',
      email: 'Your email',
      subject: 'Subject',
      subjects: ['Job opportunity', 'Automation project', 'Just saying hi'],
      message: 'Message',
      placeholder: 'Briefly describe the process you want to automate…',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Message sent. Thank you! I will reply soon.',
      error: "I couldn't send it right now. Try again or use WhatsApp.",
      close: 'Close',
      required: 'Please fill in name, email and message.',
    },
    whatsappText: 'Hi Daniel! I saw your portfolio.',
  },

  sections: {
    sobre: 'About',
    corte: 'The cut',
    impacto: 'Impact',
    metodo: 'Method',
    trajetoria: 'Journey',
    projetos: 'Projects',
    stack: 'Stack',
    contato: 'Contact',
  },

  profile: {
    role: 'Automation & AI',
    current: 'Growth Ops @ Caffeine Army',
    tagline:
      'I turn manual processes into automated flows with n8n, Python and AI. When an off-the-shelf tool falls short, I code the integration.',
    manifesto: 'If your operation still depends on spreadsheets, copy and paste and someone remembering deadlines, that is where I come in.',
    bio: [
      "I'm a developer from Salvador, Brazil, focused on automation and artificial intelligence. Today I'm a Growth Operations intern on the B2C Growth team at Caffeine Army, where I have already shipped more than 10 automations.",
      "I study Software Engineering at UCSAL, take part in LAMIT, an academic league for programming and innovation, and finished first among 500+ students in Infinity School's Full Stack program.",
    ],
    facts: [
      { k: 'Based in', v: 'Salvador, Brazil' },
      { k: 'Now', v: 'Growth Ops · Caffeine Army' },
      { k: 'Studying', v: 'Software Eng. · UCSAL' },
      { k: 'Focus', v: 'n8n · Python · AI' },
    ],
  },

  why: {
    intro:
      'I admire Japanese culture, but the reason is more concrete: the ideas that guide my work were born there. 道 (dō) means path. This site is mine.',
    items: [
      {
        title: 'Automation with a human touch',
        text: 'In 1896, Sakichi Toyoda built a loom that stopped by itself when a thread broke. Toyota turned it into a principle: the machine does the work and, when something goes wrong, it stops and calls a person.',
        practice: 'That is the Bahn flow: it reads 1,000+ orders a day, finds the failure and pings the team on Slack.',
      },
      {
        title: 'Continuous improvement',
        text: 'Get a little better every day, starting with the people who do the work. Look at the process, find the waste (無駄, muda) and cut it.',
        practice: 'Every automation I build starts here: copy and paste is muda.',
      },
      {
        title: 'The path of learning',
        text: 'In the dojo, a student goes through three stages: shu, follow the form; ha, break and adapt; ri, create your own path.',
        practice: 'SERPRO and Infinity were my shu. Daten and Motoca, the ha. At Caffeine Army, on the way to ri.',
      },
    ],
  },

  stages: { shu: 'follow the form', ha: 'break and adapt', ri: 'create the path' },

  metrics: [
    { prefix: 'R$ ', suffix: 'k+', label: 'in cost savings', source: 'AI blog · Caffeine Army' },
    { prefix: '', suffix: '+', label: 'orders read per day', source: 'Bahn flow · Caffeine Army' },
    { prefix: 'up to ', suffix: '', label: 'tenders read by AI', source: 'Versus 20 to 40 a day by hand · Daten' },
    { prefix: '', suffix: '+', label: 'automations shipped', source: 'Caffeine Army · 2026' },
    { prefix: 'Top ', suffix: '', label: 'among 500+ students', source: 'Full Stack program · Infinity School' },
  ],

  kata: [
    {
      reading: 'muda · waste',
      title: 'Map',
      text: 'Before automating, I understand. I talk to the people who do the work, draw the process as it really is and find the waste: the spreadsheet, the copy and paste and the forgotten deadline.',
      node: { name: 'Current process', lines: ['input: spreadsheet.xlsx', 'bottleneck: copy and paste', 'risk: missed deadline'] },
    },
    {
      reading: 'jidoka · automation with a human touch',
      title: 'Automate',
      text: 'I turn manual work into flows with n8n, Python and AI. At Daten, reading public tenders went from 20 to 40 a day by hand to 200 to 500 processed by AI.',
      node: { name: 'AI · tender reader', lines: ['model: OpenAI', 'input: tender.pdf', 'output: structured data'] },
      compare: { before: 'Manual', beforeValue: '20–40 / day', after: 'With AI', afterValue: '200–500' },
    },
    {
      reading: 'tsuna · connect',
      title: 'Integrate',
      text: 'When an off-the-shelf tool falls short, I code the integration. REST APIs, webhooks and FastAPI to make Shopify, HubSpot, Slack, Trello and WhatsApp talk to each other.',
      node: { name: 'Webhook → API', lines: ['POST /orders', 'auth: token', 'retry: 3x'] },
    },
    {
      reading: 'kaizen · continuous improvement',
      title: 'Monitor',
      text: 'A good flow warns you when something goes off track. Alerts on Slack and WhatsApp, spreadsheets that build themselves and error handling so the integration never breaks the operation. Every alert becomes an improvement.',
      node: { name: 'Alert · Slack', lines: ['if: order failed', 'build: spreadsheet', 'notify: owner team'] },
    },
  ],

  experience: {
    caffeine: {
      role: 'Growth Operations Intern',
      period: 'Aug 2026 — present',
      points: [
        'AI blog: automated the company blog with AI in the loop, saving more than R$ 8k in costs.',
        'Bahn: a flow that reads 1,000+ orders a day, flags failures, builds the spreadsheet and sends Slack alerts.',
        'Creatives: a system that produces ad creatives at scale and low cost, now gaining video generation.',
        'n8n flows with APIs and webhooks connecting Shopify, HubSpot and Slack.',
      ],
    },
    motoca: {
      role: 'Junior Backend Developer',
      period: 'Jun — Jul 2026',
      points: [
        "FastAPI middleware that centralizes the integration with Ituran's API to look up users and unlock motorcycles.",
        "Endpoint that validates the CPF (Brazilian tax ID) and, if there is no account, checks Motoca's lead base.",
        'Communication error handling so the integration never breaks the flow.',
      ],
    },
    daten: {
      role: 'Artificial Intelligence Analyst',
      period: 'Sep 2025 — Jan 2026',
      points: [
        'Automation where AI reads public tender documents in PDF and extracts the data to Excel: 200 to 500 tenders, versus 20 to 40 a day by hand.',
        'Integration with Trello (automatic tasks) and WhatsApp (results and deadlines).',
        'Deadline rules that trigger alerts when a tender needs attention.',
      ],
    },
    serpro: {
      role: 'Technology Intern',
      period: 'Mar — Sep 2025',
      points: [
        'Requirements analysis and Figma prototypes for Ocorrências, a system used by federal civil servants.',
        'Software development, technical documentation, testing and customer support.',
      ],
    },
  },

  education: {
    ucsal: { title: 'Software Engineering', place: 'UCSAL', period: '2025 — 2028', note: "Bachelor's in progress" },
    infinity: { title: 'Full Stack Program', place: 'Infinity School', period: 'Completed', note: 'Ranked #1 among 500+ students' },
    lamit: { title: 'LAMIT', place: 'Academic league', period: 'Member', note: 'Programming and innovation' },
    ufba: { title: 'Computer Engineering', place: 'UFBA', period: '4 semesters', note: 'Transferred to UCSAL' },
  },

  projects: {
    licitacoes: {
      title: 'AI tender reader',
      org: 'Daten Tecnologia · 2025',
      summary: 'AI reads the tender PDF, extracts what matters to Excel, creates the Trello task and sends deadline alerts on WhatsApp.',
      metric: { value: '200–500', label: 'tenders processed' },
      flow: ['Tender PDF', 'AI', 'Excel', 'Trello', 'WhatsApp'],
    },
    bahn: {
      title: 'Bahn · order monitor',
      org: 'Caffeine Army · 2026',
      summary: "Reads every order of the day, finds the failures, builds the spreadsheet and sends a Slack alert to the team in charge.",
      metric: { value: '1,000+', label: 'orders per day' },
      flow: ['Orders', 'Validation', 'Sheet', 'Slack'],
    },
    'blog-ia': {
      title: 'AI-powered blog',
      org: 'Caffeine Army · 2026',
      summary: "Automation of the company blog, with AI built into the content production process.",
      metric: { value: 'R$ 8k+', label: 'in cost savings' },
      flow: ['Content', 'AI', 'Blog'],
    },
    criativos: {
      title: 'Creatives at scale',
      org: 'Caffeine Army · 2026',
      summary: 'A system that produces ad creatives at scale and low cost, now gaining video generation.',
      metric: { value: 'Scale', label: 'at low cost' },
      flow: ['Input', 'AI', 'Creatives', 'Videos'],
    },
    ituran: {
      title: 'Ituran middleware',
      org: 'Motoca · 2026',
      summary: 'FastAPI middleware that looks up the user by CPF, falls back to the lead base when there is no account and unlocks the motorcycle.',
      metric: { value: 'FastAPI', label: 'resilient integration' },
      flow: ['CPF', 'FastAPI', 'Ituran API', 'Unlock'],
    },
    labvivo: {
      title: 'LabVivo',
      org: 'Hackathon · 2026',
      summary: 'Mindful phone use at school: the teacher builds a lesson plan of moments and decides in real time when phones rest and when they become a lab, with an AI tutor.',
    },
    'controle-gastos': {
      title: 'Expense Tracker',
      org: 'Technical challenge · 2026',
      summary: 'Full stack household expense system: people, income, expenses and individual and overall totals, with a decoupled REST API.',
    },
    'email-marketing': {
      title: 'Email Marketing Automation',
      org: 'Personal project · 2025',
      summary: 'Campaigns with lists, dynamic fields, scheduling, bulk sending and reports.',
    },
    lucynara: {
      title: 'Lucynara Tambon Law Office',
      org: 'Freelance · 2025',
      summary: 'Institutional website for a law office, responsive and with a contact form.',
    },
  },

  stack: {
    groups: { auto: 'Automation & AI', backend: 'Backend', frontend: 'Frontend', data: 'Data', tools: 'Tools' },
    marks: {
      auto: 'jidō · on its own',
      backend: 'ura · what you do not see',
      frontend: 'omote · what you see',
      data: 'kura · the storehouse',
      tools: 'dōgu · tools',
    },
    names: { prompt: 'Prompt Eng.', apis: 'REST APIs' },
  },
};

export default en;
