import type { Dict } from './pt';

const it: Dict = {
  meta: {
    title: 'Daniel Tambon · Automazione e IA',
    description:
      'Sviluppatore a Salvador (Brasile) specializzato in automazione e IA. Trasformo processi manuali in flussi automatizzati con n8n, Python e IA.',
  },

  ui: {
    skip: 'Vai al contenuto',
    nav: {
      home: 'Inizio',
      available: 'Disponibile',
      menu: 'Menu',
      sections: 'Sezioni',
      path: '道 · La via',
      themeToLight: 'Passa al tema chiaro',
      themeToDark: 'Passa al tema scuro',
      language: 'Lingua',
    },
    preloader: 'Accendendo le lanterne',
    hero: {
      aria: 'Presentazione',
      flow: 'Flusso',
      state: { idle: 'attivo', running: 'in esecuzione', done: 'completato' },
      ctaProjects: 'Vedi i progetti',
      ctaTalk: 'Parliamone',
      cue: 'Scorri per entrare',
    },
    gateAbout: { jp: '門', caption: 'torii → dojo', aside: '門 · Il portale' },
    about: {
      aside: '人 · La persona',
      photoAlt: 'Ritratto di Daniel Tambon',
      whyKicker: 'Perché il Giappone',
      whyTitle: ['Perché', '道?'],
      practice: 'In pratica',
    },
    cut: {
      label: 'Il taglio',
      tag: '斬 · zan / il taglio',
      pains: ['Fogli di calcolo.', 'Copia e incolla.', 'Scadenze dimenticate.'],
      title: ['Taglio il manuale.', 'Resta il flusso.'],
      lead: 'Fogli di calcolo, copia e incolla e scadenze dimenticate sono spreco. Un taglio netto, e ciò che resta è il processo che va da solo.',
      hint: 'Scorri per tagliare',
    },
    impact: { aside: '灯 · Le lanterne', title: ['Ogni lanterna,', 'un risultato.'] },
    method: { aside: '型 · I quattro kata' },
    journey: {
      aside: '路 · Il cammino',
      title: ['Ogni passo', 'ha acceso il successivo.'],
      now: 'ora',
      schoolKicker: "L'allenamento",
      schoolTitle: 'Formazione',
    },
    gateDojo: { jp: '道場', caption: 'dojo', aside: '巻物 · Le pergamene' },
    projects: {
      title: ['Le', 'pergamene.'],
      lead: "Nel dojo si conservano i registri dell'allenamento. Qui ci sono le automazioni che girano ogni giorno in aziende reali e i sistemi che ho scritto riga per riga.",
      count: '{a} automazioni · {c} progetti di codice · scorri di lato →',
      automations: { title: 'Automazioni', note: "Flussi reali in produzione, che tolgono lavoro manuale all'operatività." },
      code: { title: 'Codice', note: 'Prodotti e sistemi che ho costruito da zero.' },
      kindAuto: 'Automazione',
      kindCode: 'Codice',
      live: 'Vedi online',
      endLead: 'Nuove pergamene in lavorazione.',
      all: 'Tutto su GitHub',
      shotAlt: 'Home page di {p}',
    },
    stack: { aside: '道具 · Gli strumenti' },
    contact: {
      aside: "月 · La luna nell'acqua",
      title: ['La tua operatività', 'merita un flusso.'],
      lead: "Vuoi parlare di automazione, IA o di un'opportunità? Scrivimi: il prossimo processo manuale a diventare flusso potrebbe essere il tuo.",
      whatsapp: 'Scrivimi su WhatsApp',
      write: "Scrivi un'email",
      copy: 'Copia email',
      copied: 'Email copiata',
      made: 'Fatto a Salvador con Astro',
      top: "Torna su",
    },
    mail: {
      title: ['Mandami un', 'messaggio.'],
      lead: 'Rispondo entro un giorno lavorativo.',
      name: 'Il tuo nome',
      email: 'La tua email',
      subject: 'Oggetto',
      subjects: ['Opportunità di lavoro', 'Progetto di automazione', 'Solo un saluto'],
      message: 'Messaggio',
      placeholder: 'Raccontami in breve il processo che vuoi automatizzare…',
      send: 'Invia messaggio',
      sending: 'Invio in corso…',
      ok: 'Messaggio inviato. Grazie! Rispondo presto.',
      error: 'Non sono riuscito a inviarlo. Riprova o usa WhatsApp.',
      close: 'Chiudi',
      required: 'Compila nome, email e messaggio.',
    },
    whatsappText: 'Ciao Daniel! Ho visto il tuo portfolio.',
  },

  sections: {
    sobre: 'Chi sono',
    corte: 'Il taglio',
    impacto: 'Impatto',
    metodo: 'Metodo',
    trajetoria: 'Percorso',
    projetos: 'Progetti',
    stack: 'Stack',
    contato: 'Contatti',
  },

  profile: {
    role: 'Automazione e IA',
    current: 'Growth Ops @ Caffeine Army',
    tagline:
      'Trasformo processi manuali in flussi automatizzati con n8n, Python e IA. Quando lo strumento pronto non basta, scrivo io l’integrazione.',
    manifesto: 'Se la tua operatività dipende ancora da fogli di calcolo, copia e incolla e da qualcuno che ricordi le scadenze, è lì che entro in gioco.',
    bio: [
      'Sono uno sviluppatore di Salvador (Brasile), specializzato in automazione e intelligenza artificiale. Oggi sono stagista di Growth Operations nel team B2C Growth di Caffeine Army, dove ho già realizzato più di 10 automazioni.',
      'Studio Ingegneria del Software alla UCSAL, faccio parte di LAMIT, lega accademica di programmazione e innovazione, e sono arrivato primo su oltre 500 studenti nel percorso Full Stack di Infinity School.',
    ],
    facts: [
      { k: 'Base', v: 'Salvador, Brasile' },
      { k: 'Ora', v: 'Growth Ops · Caffeine Army' },
      { k: 'Studio', v: 'Ing. del Software · UCSAL' },
      { k: 'Focus', v: 'n8n · Python · IA' },
    ],
  },

  why: {
    intro:
      'Ammiro la cultura giapponese, ma il motivo è più concreto: le idee che guidano il mio lavoro sono nate lì. 道 (dō) significa via. Questo sito è la mia.',
    items: [
      {
        title: 'Automazione con tocco umano',
        text: 'Nel 1896 Sakichi Toyoda creò un telaio che si fermava da solo quando un filo si rompeva. Toyota ne fece un principio: la macchina lavora e, quando qualcosa va storto, si ferma e chiama una persona.',
        practice: 'È il flusso Bahn: legge oltre 1.000 ordini al giorno, trova il guasto e avvisa il team su Slack.',
      },
      {
        title: 'Miglioramento continuo',
        text: 'Migliorare un po’ ogni giorno, partendo da chi fa il lavoro. Guardare il processo, trovare lo spreco (無駄, muda) e tagliarlo.',
        practice: 'Ogni mia automazione inizia così: il copia e incolla è muda.',
      },
      {
        title: 'La via dell’apprendimento',
        text: 'Nel dojo l’allievo attraversa tre fasi: shu, seguire la forma; ha, rompere e adattare; ri, creare la propria via.',
        practice: 'SERPRO e Infinity sono stati lo shu. Daten e Motoca, lo ha. In Caffeine Army, verso il ri.',
      },
    ],
  },

  stages: { shu: 'seguire la forma', ha: 'rompere e adattare', ri: 'creare la via' },

  metrics: [
    { prefix: 'R$ ', suffix: ' mila+', label: 'di costi risparmiati', source: 'Blog con IA · Caffeine Army' },
    { prefix: '', suffix: '+', label: 'ordini letti al giorno', source: 'Flusso Bahn · Caffeine Army' },
    { prefix: 'fino a ', suffix: '', label: "gare d'appalto lette dall'IA", source: 'Contro 20–40 al giorno a mano · Daten' },
    { prefix: '', suffix: '+', label: 'automazioni consegnate', source: 'Caffeine Army · 2026' },
    { prefix: 'Top ', suffix: '', label: 'su 500+ studenti', source: 'Percorso Full Stack · Infinity School' },
  ],

  kata: [
    {
      reading: 'muda · spreco',
      title: 'Mappare',
      text: 'Prima di automatizzare, capisco. Parlo con chi fa il lavoro, disegno il processo così com’è davvero e trovo lo spreco: il foglio di calcolo, il copia e incolla e la scadenza dimenticata.',
      node: { name: 'Processo attuale', lines: ['input: foglio.xlsx', 'collo di bottiglia: copia e incolla', 'rischio: scadenza dimenticata'] },
    },
    {
      reading: 'jidoka · automazione con tocco umano',
      title: 'Automatizzare',
      text: 'Trasformo il manuale in flusso con n8n, Python e IA. In Daten la lettura dei bandi è passata da 20–40 al giorno a mano a 200–500 elaborati dall’IA.',
      node: { name: 'IA · lettura dei bandi', lines: ['modello: OpenAI', 'input: bando.pdf', 'output: dati strutturati'] },
      compare: { before: 'Manuale', beforeValue: '20–40 / giorno', after: 'Con IA', afterValue: '200–500' },
    },
    {
      reading: 'tsuna · collegare',
      title: 'Integrare',
      text: 'Quando lo strumento pronto non basta, scrivo io l’integrazione. API REST, webhook e FastAPI per far dialogare Shopify, HubSpot, Slack, Trello e WhatsApp.',
      node: { name: 'Webhook → API', lines: ['POST /ordini', 'auth: token', 'retry: 3x'] },
    },
    {
      reading: 'kaizen · miglioramento continuo',
      title: 'Monitorare',
      text: 'Un buon flusso avvisa quando qualcosa esce dai binari. Alert su Slack e WhatsApp, fogli di calcolo che si compilano da soli e gestione degli errori perché l’integrazione non blocchi mai l’operatività. Ogni alert diventa un miglioramento.',
      node: { name: 'Alert · Slack', lines: ['se: ordine fallito', 'compila: foglio', 'avvisa: team responsabile'] },
    },
  ],

  experience: {
    caffeine: {
      role: 'Stagista Growth Operations',
      period: 'ago 2026 — oggi',
      points: [
        'Blog con IA: ho automatizzato il blog con l’IA nel processo, risparmiando oltre R$ 8 mila.',
        'Bahn: flusso che legge oltre 1.000 ordini al giorno, individua i guasti, compila il foglio e invia alert su Slack.',
        'Creatività: sistema che produce creatività su larga scala a basso costo, ora anche con la creazione di video.',
        'Flussi n8n con API e webhook che integrano Shopify, HubSpot e Slack.',
      ],
    },
    motoca: {
      role: 'Sviluppatore Junior · Backend',
      period: 'giu — lug 2026',
      points: [
        'Middleware in FastAPI che centralizza l’integrazione con l’API di Ituran per consultare gli utenti e sbloccare le moto.',
        'Endpoint che valida il CPF (codice fiscale brasiliano) e, senza registrazione, consulta la base lead di Motoca.',
        'Gestione degli errori di comunicazione perché l’integrazione non interrompa mai il flusso.',
      ],
    },
    daten: {
      role: 'Analista di Intelligenza Artificiale',
      period: 'set 2025 — gen 2026',
      points: [
        'Automazione in cui l’IA legge i bandi di gara in PDF ed estrae i dati in Excel: da 200 a 500 gare, contro 20–40 al giorno a mano.',
        'Integrazione con Trello (attività automatiche) e WhatsApp (risultati e scadenze).',
        'Regole di calcolo delle scadenze che inviano alert quando una gara richiede attenzione.',
      ],
    },
    serpro: {
      role: 'Stagista di Tecnologia',
      period: 'mar — set 2025',
      points: [
        'Analisi dei requisiti e prototipi in Figma per Ocorrências, sistema usato da dipendenti pubblici federali.',
        'Sviluppo software, documentazione tecnica, test e assistenza clienti.',
      ],
    },
  },

  education: {
    ucsal: { title: 'Ingegneria del Software', place: 'UCSAL', period: '2025 — 2028', note: 'Laurea in corso' },
    infinity: { title: 'Percorso Full Stack', place: 'Infinity School', period: 'Completato', note: 'Primo su 500+ studenti' },
    lamit: { title: 'LAMIT', place: 'Lega accademica', period: 'Membro', note: 'Programmazione e innovazione' },
    ufba: { title: 'Ingegneria Informatica', place: 'UFBA', period: '4 semestri', note: 'Trasferito alla UCSAL' },
  },

  projects: {
    licitacoes: {
      title: 'Lettore di bandi con IA',
      org: 'Daten Tecnologia · 2025',
      summary: 'L’IA legge il bando in PDF, estrae ciò che conta in Excel, crea l’attività su Trello e avvisa le scadenze su WhatsApp.',
      metric: { value: '200–500', label: 'bandi elaborati' },
      flow: ['Bando PDF', 'IA', 'Excel', 'Trello', 'WhatsApp'],
    },
    bahn: {
      title: 'Bahn · monitor degli ordini',
      org: 'Caffeine Army · 2026',
      summary: 'Legge tutti gli ordini del giorno, trova i guasti, compila il foglio e invia l’alert su Slack al team responsabile.',
      metric: { value: '1.000+', label: 'ordini al giorno' },
      flow: ['Ordini', 'Verifica', 'Foglio', 'Slack'],
    },
    'blog-ia': {
      title: 'Blog con IA',
      org: 'Caffeine Army · 2026',
      summary: 'Automazione del blog aziendale con l’IA integrata nella produzione dei contenuti.',
      metric: { value: 'R$ 8 mila+', label: 'di costi risparmiati' },
      flow: ['Contenuti', 'IA', 'Blog'],
    },
    criativos: {
      title: 'Creatività su larga scala',
      org: 'Caffeine Army · 2026',
      summary: 'Sistema che produce creatività su larga scala a basso costo e che sta aggiungendo la creazione di video.',
      metric: { value: 'Scala', label: 'a basso costo' },
      flow: ['Input', 'IA', 'Creatività', 'Video'],
    },
    ituran: {
      title: 'Middleware Ituran',
      org: 'Motoca · 2026',
      summary: 'Middleware in FastAPI che cerca l’utente tramite CPF, ripiega sulla base lead se non è registrato e sblocca la moto.',
      metric: { value: 'FastAPI', label: 'integrazione resiliente' },
      flow: ['CPF', 'FastAPI', 'Ituran API', 'Sblocco'],
    },
    labvivo: {
      title: 'LabVivo',
      org: 'Hackathon · 2026',
      summary: 'Uso consapevole dello smartphone a scuola: l’insegnante prepara una scaletta di momenti e decide in tempo reale quando il telefono riposa e quando diventa laboratorio, con un tutor IA.',
    },
    'controle-gastos': {
      title: 'Controllo Spese',
      org: 'Sfida tecnica · 2026',
      summary: 'Sistema full stack per le spese domestiche: persone, entrate, uscite e totali individuali e generali, con API REST disaccoppiata.',
    },
    'email-marketing': {
      title: 'Automazione Email Marketing',
      org: 'Progetto personale · 2025',
      summary: 'Campagne con liste, campi dinamici, pianificazione, invio massivo e report.',
    },
    lucynara: {
      title: 'Studio Legale Lucynara Tambon',
      org: 'Freelance · 2025',
      summary: 'Sito istituzionale per uno studio legale, responsive e con modulo di contatto.',
    },
  },

  stack: {
    groups: { auto: 'Automazione e IA', backend: 'Backend', frontend: 'Frontend', data: 'Dati', tools: 'Strumenti' },
    marks: {
      auto: 'jidō · da solo',
      backend: 'ura · ciò che non si vede',
      frontend: 'omote · ciò che si vede',
      data: 'kura · il magazzino',
      tools: 'dōgu · strumenti',
    },
    names: { prompt: 'Prompt Eng.', apis: 'API REST' },
  },
};

export default it;
