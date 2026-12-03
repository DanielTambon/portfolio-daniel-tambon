import type { Dict } from './pt';

const de: Dict = {
  meta: {
    title: 'Daniel Tambon · Automatisierung & KI',
    description:
      'Entwickler aus Salvador (Brasilien) mit Fokus auf Automatisierung und KI. Ich verwandle manuelle Prozesse in automatisierte Flows mit n8n, Python und KI.',
  },

  ui: {
    skip: 'Zum Inhalt springen',
    nav: {
      home: 'Start',
      available: 'Verfügbar',
      menu: 'Menü',
      sections: 'Abschnitte',
      path: '道 · Der Weg',
      themeToLight: 'Zum hellen Design wechseln',
      themeToDark: 'Zum dunklen Design wechseln',
      language: 'Sprache',
    },
    preloader: 'Die Laternen werden entzündet',
    hero: {
      aria: 'Vorstellung',
      flow: 'Flow',
      state: { idle: 'aktiv', running: 'läuft', done: 'fertig' },
      ctaProjects: 'Projekte ansehen',
      ctaTalk: 'Kontakt',
      cue: 'Scrollen zum Eintreten',
    },
    gateAbout: { jp: '門', caption: 'Torii → Dojo', aside: '門 · Das Tor' },
    about: {
      aside: '人 · Die Person',
      photoAlt: 'Porträt von Daniel Tambon',
      whyKicker: 'Warum Japan',
      whyTitle: ['Warum', '道?'],
      practice: 'In der Praxis',
    },
    cut: {
      label: 'Der Schnitt',
      tag: '斬 · zan / der Schnitt',
      pains: ['Tabellen.', 'Copy & Paste.', 'Vergessene Fristen.'],
      title: ['Ich schneide das Manuelle.', 'Der Flow bleibt.'],
      lead: 'Tabellen, Copy & Paste und vergessene Fristen sind Verschwendung. Ein sauberer Schnitt, und übrig bleibt der Prozess, der von selbst läuft.',
      hint: 'Scrollen zum Schneiden',
    },
    impact: { aside: '灯 · Die Laternen', title: ['Jede Laterne,', 'ein Ergebnis.'] },
    method: { aside: '型 · Die vier Katas' },
    journey: {
      aside: '路 · Der Weg',
      title: ['Jeder Schritt', 'entzündete den nächsten.'],
      now: 'jetzt',
      schoolKicker: 'Das Training',
      schoolTitle: 'Ausbildung',
    },
    gateDojo: { jp: '道場', caption: 'Dojo', aside: '巻物 · Die Schriftrollen' },
    projects: {
      title: ['Die', 'Schriftrollen.'],
      lead: 'Im Dojo liegen die Aufzeichnungen des Trainings. Hier sind die Automatisierungen, die jeden Tag in echten Unternehmen laufen, und die Systeme, die ich Zeile für Zeile geschrieben habe.',
      count: '{a} Automatisierungen · {c} Code-Projekte · seitwärts scrollen →',
      automations: { title: 'Automatisierungen', note: 'Echte Flows im Einsatz, die dem Betrieb manuelle Arbeit abnehmen.' },
      code: { title: 'Code', note: 'Produkte und Systeme, die ich von Grund auf gebaut habe.' },
      kindAuto: 'Automatisierung',
      kindCode: 'Code',
      live: 'Live ansehen',
      endLead: 'Neue Schriftrollen in Arbeit.',
      all: 'Alles auf GitHub',
      shotAlt: 'Startseite von {p}',
    },
    stack: { aside: '道具 · Die Werkzeuge' },
    contact: {
      aside: '月 · Der Mond im Wasser',
      title: ['Ihr Betrieb', 'verdient einen Flow.'],
      lead: 'Lust auf ein Gespräch über Automatisierung, KI oder eine Chance? Schreiben Sie mir: Der nächste manuelle Prozess, der zum Flow wird, könnte Ihrer sein.',
      whatsapp: 'Per WhatsApp schreiben',
      write: 'E-Mail schreiben',
      copy: 'E-Mail kopieren',
      copied: 'E-Mail kopiert',
      made: 'Gemacht in Salvador mit Astro',
      top: 'Nach oben',
    },
    mail: {
      title: ['Schreiben Sie mir eine', 'Nachricht.'],
      lead: 'Ich antworte innerhalb eines Werktags.',
      name: 'Ihr Name',
      email: 'Ihre E-Mail',
      subject: 'Betreff',
      subjects: ['Jobangebot', 'Automatisierungsprojekt', 'Einfach Hallo sagen'],
      message: 'Nachricht',
      placeholder: 'Beschreiben Sie kurz den Prozess, den Sie automatisieren möchten…',
      send: 'Nachricht senden',
      sending: 'Wird gesendet…',
      ok: 'Nachricht gesendet. Danke! Ich melde mich bald.',
      error: 'Das Senden hat gerade nicht geklappt. Bitte erneut versuchen oder WhatsApp nutzen.',
      close: 'Schließen',
      required: 'Bitte Name, E-Mail und Nachricht ausfüllen.',
    },
    whatsappText: 'Hallo Daniel! Ich habe dein Portfolio gesehen.',
  },

  sections: {
    sobre: 'Über mich',
    corte: 'Der Schnitt',
    impacto: 'Wirkung',
    metodo: 'Methode',
    trajetoria: 'Werdegang',
    projetos: 'Projekte',
    stack: 'Stack',
    contato: 'Kontakt',
  },

  profile: {
    role: 'Automatisierung & KI',
    current: 'Growth Ops @ Caffeine Army',
    tagline:
      'Ich verwandle manuelle Prozesse in automatisierte Flows mit n8n, Python und KI. Wenn das fertige Tool nicht reicht, programmiere ich die Integration.',
    manifesto: 'Wenn Ihr Betrieb noch von Tabellen, Copy & Paste und jemandem abhängt, der an Fristen denkt, dann komme ich ins Spiel.',
    bio: [
      'Ich bin Entwickler aus Salvador (Brasilien) mit Fokus auf Automatisierung und künstliche Intelligenz. Derzeit bin ich Growth-Operations-Praktikant im B2C-Growth-Team von Caffeine Army, wo ich bereits mehr als 10 Automatisierungen umgesetzt habe.',
      'Ich studiere Software Engineering an der UCSAL, bin Mitglied der LAMIT, einer akademischen Liga für Programmierung und Innovation, und war Jahrgangsbester unter mehr als 500 Teilnehmenden im Full-Stack-Programm der Infinity School.',
    ],
    facts: [
      { k: 'Standort', v: 'Salvador, Brasilien' },
      { k: 'Aktuell', v: 'Growth Ops · Caffeine Army' },
      { k: 'Studium', v: 'Software Eng. · UCSAL' },
      { k: 'Fokus', v: 'n8n · Python · KI' },
    ],
  },

  why: {
    intro:
      'Ich bewundere die japanische Kultur, aber der Grund ist konkreter: Die Ideen, die meine Arbeit leiten, sind dort entstanden. 道 (dō) bedeutet Weg. Diese Seite ist meiner.',
    items: [
      {
        title: 'Automatisierung mit menschlicher Note',
        text: '1896 baute Sakichi Toyoda einen Webstuhl, der von selbst anhielt, wenn ein Faden riss. Toyota machte daraus ein Prinzip: Die Maschine arbeitet und hält an, wenn etwas schiefgeht, und ruft einen Menschen.',
        practice: 'Das ist der Bahn-Flow: Er liest täglich über 1.000 Bestellungen, findet den Fehler und alarmiert das Team in Slack.',
      },
      {
        title: 'Kontinuierliche Verbesserung',
        text: 'Jeden Tag ein wenig besser werden, ausgehend von denen, die die Arbeit machen. Den Prozess ansehen, die Verschwendung (無駄, muda) finden und wegschneiden.',
        practice: 'Jede meiner Automatisierungen beginnt so: Copy & Paste ist muda.',
      },
      {
        title: 'Der Weg des Lernens',
        text: 'Im Dojo durchläuft der Schüler drei Stufen: shu, der Form folgen; ha, brechen und anpassen; ri, den eigenen Weg gehen.',
        practice: 'SERPRO und Infinity waren mein shu. Daten und Motoca das ha. Bei Caffeine Army auf dem Weg zum ri.',
      },
    ],
  },

  stages: { shu: 'der Form folgen', ha: 'brechen und anpassen', ri: 'den Weg erschaffen' },

  metrics: [
    { prefix: 'R$ ', suffix: ' Tsd.+', label: 'Kosten eingespart', source: 'KI-Blog · Caffeine Army' },
    { prefix: '', suffix: '+', label: 'Bestellungen pro Tag gelesen', source: 'Bahn-Flow · Caffeine Army' },
    { prefix: 'bis zu ', suffix: '', label: 'Ausschreibungen von KI gelesen', source: 'Statt 20–40 pro Tag von Hand · Daten' },
    { prefix: '', suffix: '+', label: 'Automatisierungen geliefert', source: 'Caffeine Army · 2026' },
    { prefix: 'Top ', suffix: '', label: 'unter 500+ Teilnehmenden', source: 'Full-Stack-Programm · Infinity School' },
  ],

  kata: [
    {
      reading: 'muda · Verschwendung',
      title: 'Erfassen',
      text: 'Bevor ich automatisiere, verstehe ich. Ich spreche mit denen, die die Arbeit machen, zeichne den Prozess so, wie er wirklich ist, und finde die Verschwendung: die Tabelle, das Copy & Paste und die vergessene Frist.',
      node: { name: 'Aktueller Prozess', lines: ['Eingabe: tabelle.xlsx', 'Engpass: Copy & Paste', 'Risiko: vergessene Frist'] },
    },
    {
      reading: 'jidoka · Automatisierung mit menschlicher Note',
      title: 'Automatisieren',
      text: 'Ich verwandle Handarbeit in Flows mit n8n, Python und KI. Bei Daten stieg das Lesen von Ausschreibungen von 20–40 pro Tag von Hand auf 200–500, verarbeitet von der KI.',
      node: { name: 'KI · Ausschreibungsleser', lines: ['Modell: OpenAI', 'Eingabe: ausschreibung.pdf', 'Ausgabe: strukturierte Daten'] },
      compare: { before: 'Manuell', beforeValue: '20–40 / Tag', after: 'Mit KI', afterValue: '200–500' },
    },
    {
      reading: 'tsuna · verbinden',
      title: 'Integrieren',
      text: 'Wenn das fertige Tool nicht reicht, programmiere ich die Integration. REST-APIs, Webhooks und FastAPI, damit Shopify, HubSpot, Slack, Trello und WhatsApp miteinander sprechen.',
      node: { name: 'Webhook → API', lines: ['POST /bestellungen', 'auth: token', 'retry: 3x'] },
    },
    {
      reading: 'kaizen · kontinuierliche Verbesserung',
      title: 'Überwachen',
      text: 'Ein guter Flow meldet sich, wenn etwas aus dem Ruder läuft. Alerts in Slack und WhatsApp, Tabellen, die sich selbst füllen, und Fehlerbehandlung, damit die Integration den Betrieb nie stört. Jeder Alert wird zu einer Verbesserung.',
      node: { name: 'Alert · Slack', lines: ['wenn: Bestellung fehlgeschlagen', 'erstellt: Tabelle', 'meldet: zuständiges Team'] },
    },
  ],

  experience: {
    caffeine: {
      role: 'Praktikant Growth Operations',
      period: 'Aug. 2026 — heute',
      points: [
        'KI-Blog: Blog mit KI im Prozess automatisiert, über R$ 8 Tsd. Kosten eingespart.',
        'Bahn: Flow, der täglich über 1.000 Bestellungen liest, Fehler erkennt, die Tabelle erstellt und Slack-Alerts auslöst.',
        'Creatives: System, das Werbemittel skalierbar und günstig produziert, jetzt auch mit Videoerstellung.',
        'n8n-Flows mit APIs und Webhooks, die Shopify, HubSpot und Slack verbinden.',
      ],
    },
    motoca: {
      role: 'Junior-Entwickler · Backend',
      period: 'Jun. — Jul. 2026',
      points: [
        'FastAPI-Middleware, die die Integration mit der Ituran-API bündelt, um Nutzer abzufragen und Motorräder zu entsperren.',
        'Endpoint, der die CPF (brasilianische Steuernummer) prüft und ohne Konto die Lead-Datenbank von Motoca abfragt.',
        'Fehlerbehandlung der Kommunikation, damit die Integration den Ablauf nie unterbricht.',
      ],
    },
    daten: {
      role: 'Analyst für Künstliche Intelligenz',
      period: 'Sep. 2025 — Jan. 2026',
      points: [
        'Automatisierung, bei der KI Ausschreibungsunterlagen im PDF liest und die Daten nach Excel extrahiert: 200 bis 500 Ausschreibungen statt 20 bis 40 pro Tag von Hand.',
        'Integration mit Trello (automatische Aufgaben) und WhatsApp (Ergebnisse und Fristen).',
        'Fristregeln, die Alerts auslösen, wenn eine Ausschreibung Aufmerksamkeit braucht.',
      ],
    },
    serpro: {
      role: 'Praktikant Technologie',
      period: 'März — Sep. 2025',
      points: [
        'Anforderungsanalyse und Figma-Prototypen für Ocorrências, ein System für Bundesbedienstete.',
        'Softwareentwicklung, technische Dokumentation, Tests und Kundensupport.',
      ],
    },
  },

  education: {
    ucsal: { title: 'Software Engineering', place: 'UCSAL', period: '2025 — 2028', note: 'Bachelor, laufend' },
    infinity: { title: 'Full-Stack-Programm', place: 'Infinity School', period: 'Abgeschlossen', note: 'Platz 1 unter 500+ Teilnehmenden' },
    lamit: { title: 'LAMIT', place: 'Akademische Liga', period: 'Mitglied', note: 'Programmierung und Innovation' },
    ufba: { title: 'Technische Informatik', place: 'UFBA', period: '4 Semester', note: 'Wechsel zur UCSAL' },
  },

  projects: {
    licitacoes: {
      title: 'KI-Ausschreibungsleser',
      org: 'Daten Tecnologia · 2025',
      summary: 'Die KI liest die Ausschreibung als PDF, überträgt das Wichtige nach Excel, legt die Aufgabe in Trello an und meldet Fristen per WhatsApp.',
      metric: { value: '200–500', label: 'Ausschreibungen verarbeitet' },
      flow: ['PDF', 'KI', 'Excel', 'Trello', 'WhatsApp'],
    },
    bahn: {
      title: 'Bahn · Bestellmonitor',
      org: 'Caffeine Army · 2026',
      summary: 'Liest alle Bestellungen des Tages, findet die Fehler, erstellt die Tabelle und schickt dem zuständigen Team einen Slack-Alert.',
      metric: { value: '1.000+', label: 'Bestellungen pro Tag' },
      flow: ['Bestellungen', 'Prüfung', 'Tabelle', 'Slack'],
    },
    'blog-ia': {
      title: 'KI-Blog',
      org: 'Caffeine Army · 2026',
      summary: 'Automatisierung des Firmenblogs mit KI im Produktionsprozess der Inhalte.',
      metric: { value: 'R$ 8 Tsd.+', label: 'Kosten eingespart' },
      flow: ['Inhalt', 'KI', 'Blog'],
    },
    criativos: {
      title: 'Creatives in großem Maßstab',
      org: 'Caffeine Army · 2026',
      summary: 'System, das Werbemittel skalierbar und günstig produziert und gerade um Videoerstellung erweitert wird.',
      metric: { value: 'Skalierung', label: 'zu geringen Kosten' },
      flow: ['Eingabe', 'KI', 'Creatives', 'Videos'],
    },
    ituran: {
      title: 'Ituran-Middleware',
      org: 'Motoca · 2026',
      summary: 'FastAPI-Middleware, die Nutzer per CPF abfragt, ohne Konto auf die Lead-Datenbank ausweicht und das Motorrad entsperrt.',
      metric: { value: 'FastAPI', label: 'robuste Integration' },
      flow: ['CPF', 'FastAPI', 'Ituran API', 'Entsperren'],
    },
    labvivo: {
      title: 'LabVivo',
      org: 'Hackathon · 2026',
      summary: 'Bewusste Handynutzung in der Schule: Die Lehrkraft plant den Unterricht in Momenten und entscheidet live, wann das Handy ruht und wann es zum Labor wird, mit KI-Tutor.',
    },
    'controle-gastos': {
      title: 'Ausgabenkontrolle',
      org: 'Technische Challenge · 2026',
      summary: 'Full-Stack-System für Haushaltsausgaben: Personen, Einnahmen, Ausgaben sowie Einzel- und Gesamtsummen, mit entkoppelter REST-API.',
    },
    'email-marketing': {
      title: 'E-Mail-Marketing-Automatisierung',
      org: 'Eigenes Projekt · 2025',
      summary: 'Kampagnen mit Listen, dynamischen Feldern, Zeitplanung, Massenversand und Berichten.',
    },
    lucynara: {
      title: 'Kanzlei Lucynara Tambon',
      org: 'Freelance · 2025',
      summary: 'Responsive Website für eine Anwaltskanzlei mit Kontaktformular.',
    },
  },

  stack: {
    groups: { auto: 'Automatisierung & KI', backend: 'Backend', frontend: 'Frontend', data: 'Daten', tools: 'Werkzeuge' },
    marks: {
      auto: 'jidō · von selbst',
      backend: 'ura · was man nicht sieht',
      frontend: 'omote · was man sieht',
      data: 'kura · das Lagerhaus',
      tools: 'dōgu · Werkzeuge',
    },
    names: { prompt: 'Prompt Eng.', apis: 'REST-APIs' },
  },
};

export default de;
