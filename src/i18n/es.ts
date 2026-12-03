import type { Dict } from './pt';

const es: Dict = {
  meta: {
    title: 'Daniel Tambon · Automatización e IA',
    description:
      'Desarrollador en Salvador (Brasil) enfocado en automatización e IA. Convierto procesos manuales en flujos automatizados con n8n, Python e IA.',
  },

  ui: {
    skip: 'Saltar al contenido',
    nav: {
      home: 'Inicio',
      available: 'Disponible',
      menu: 'Menú',
      sections: 'Secciones',
      path: '道 · El camino',
      themeToLight: 'Cambiar al tema claro',
      themeToDark: 'Cambiar al tema oscuro',
      language: 'Idioma',
    },
    preloader: 'Encendiendo las linternas',
    hero: {
      aria: 'Presentación',
      flow: 'Flujo',
      state: { idle: 'activo', running: 'en ejecución', done: 'completado' },
      ctaProjects: 'Ver proyectos',
      ctaTalk: 'Hablemos',
      cue: 'Desplázate para entrar',
    },
    gateAbout: { jp: '門', caption: 'torii → dojo', aside: '門 · El portal' },
    about: {
      aside: '人 · La persona',
      photoAlt: 'Retrato de Daniel Tambon',
      whyKicker: 'Por qué Japón',
      whyTitle: ['¿Por qué', '道?'],
      practice: 'En la práctica',
    },
    cut: {
      label: 'El corte',
      tag: '斬 · zan / el corte',
      pains: ['Hojas de cálculo.', 'Copiar y pegar.', 'Plazos olvidados.'],
      title: ['Corto lo manual.', 'Queda el flujo.'],
      lead: 'Hojas de cálculo, copiar y pegar y plazos olvidados son desperdicio. Un corte limpio, y lo que queda es el proceso funcionando solo.',
      hint: 'Desplázate para cortar',
    },
    impact: { aside: '灯 · Las linternas', title: ['Cada linterna,', 'un resultado.'] },
    method: { aside: '型 · Los cuatro katas' },
    journey: {
      aside: '路 · El camino',
      title: ['Cada paso', 'encendió el siguiente.'],
      now: 'ahora',
      schoolKicker: 'El entrenamiento',
      schoolTitle: 'Formación',
    },
    gateDojo: { jp: '道場', caption: 'dojo', aside: '巻物 · Los pergaminos' },
    projects: {
      title: ['Los', 'pergaminos.'],
      lead: 'Dentro del dojo se guardan los registros del entrenamiento. Aquí están las automatizaciones que funcionan cada día en empresas reales y los sistemas que escribí línea por línea.',
      count: '{a} automatizaciones · {c} proyectos de código · desplázate hacia el lado →',
      automations: { title: 'Automatizaciones', note: 'Flujos reales en producción, quitando trabajo manual de la operación.' },
      code: { title: 'Código', note: 'Productos y sistemas que construí desde cero.' },
      kindAuto: 'Automatización',
      kindCode: 'Código',
      live: 'Ver en vivo',
      endLead: 'Nuevos pergaminos en producción.',
      all: 'Todo en GitHub',
      shotAlt: 'Página de inicio de {p}',
    },
    stack: { aside: '道具 · Las herramientas' },
    contact: {
      aside: '月 · La luna en el agua',
      title: ['Tu operación', 'merece un flujo.'],
      lead: '¿Quieres hablar de automatización, IA o una oportunidad? Escríbeme: el próximo proceso manual que se convierta en flujo puede ser el tuyo.',
      whatsapp: 'Escribir por WhatsApp',
      write: 'Escribir un correo',
      copy: 'Copiar correo',
      copied: 'Correo copiado',
      made: 'Hecho en Salvador con Astro',
      top: 'Volver arriba',
    },
    mail: {
      title: ['Envíame un', 'mensaje.'],
      lead: 'Respondo en un día hábil.',
      name: 'Tu nombre',
      email: 'Tu correo',
      subject: 'Asunto',
      subjects: ['Oportunidad de trabajo', 'Proyecto de automatización', 'Solo quiero saludar'],
      message: 'Mensaje',
      placeholder: 'Cuéntame brevemente el proceso que quieres automatizar…',
      send: 'Enviar mensaje',
      sending: 'Enviando…',
      ok: 'Mensaje enviado. ¡Gracias! Respondo pronto.',
      error: 'No pude enviarlo ahora. Inténtalo de nuevo o usa WhatsApp.',
      close: 'Cerrar',
      required: 'Completa nombre, correo y mensaje.',
    },
    whatsappText: '¡Hola, Daniel! Vi tu portafolio.',
  },

  sections: {
    sobre: 'Sobre mí',
    corte: 'El corte',
    impacto: 'Impacto',
    metodo: 'Método',
    trajetoria: 'Trayectoria',
    projetos: 'Proyectos',
    stack: 'Stack',
    contato: 'Contacto',
  },

  profile: {
    role: 'Automatización e IA',
    current: 'Growth Ops @ Caffeine Army',
    tagline:
      'Convierto procesos manuales en flujos automatizados con n8n, Python e IA. Cuando la herramienta lista no basta, programo la integración.',
    manifesto: 'Si tu operación todavía depende de hojas de cálculo, copiar y pegar y alguien que recuerde los plazos, ahí es donde entro yo.',
    bio: [
      'Soy desarrollador en Salvador (Brasil), enfocado en automatización e inteligencia artificial. Hoy soy becario de Growth Operations en el equipo de B2C Growth de Caffeine Army, donde ya entregué más de 10 automatizaciones.',
      'Estudio Ingeniería de Software en la UCSAL, participo en LAMIT, liga académica de programación e innovación, y fui el número 1 entre más de 500 alumnos en la formación Full Stack de Infinity School.',
    ],
    facts: [
      { k: 'Base', v: 'Salvador, Brasil' },
      { k: 'Ahora', v: 'Growth Ops · Caffeine Army' },
      { k: 'Estudio', v: 'Ing. de Software · UCSAL' },
      { k: 'Enfoque', v: 'n8n · Python · IA' },
    ],
  },

  why: {
    intro:
      'Admiro la cultura japonesa, pero el motivo es más concreto: las ideas que guían mi trabajo nacieron allí. 道 (dō) significa camino. Este sitio es el mío.',
    items: [
      {
        title: 'Automatización con toque humano',
        text: 'En 1896, Sakichi Toyoda creó un telar que se detenía solo cuando se rompía un hilo. Toyota lo convirtió en principio: la máquina trabaja y, cuando algo sale mal, se detiene y llama a una persona.',
        practice: 'Es el flujo Bahn: lee más de 1.000 pedidos al día, encuentra la falla y avisa al equipo en Slack.',
      },
      {
        title: 'Mejora continua',
        text: 'Mejorar un poco cada día, a partir de quien hace el trabajo. Mirar el proceso, encontrar el desperdicio (無駄, muda) y cortarlo.',
        practice: 'Toda automatización mía empieza así: copiar y pegar es muda.',
      },
      {
        title: 'El camino del aprendizaje',
        text: 'En el dojo, el alumno pasa por tres fases: shu, seguir la forma; ha, romper y adaptar; ri, crear su propio camino.',
        practice: 'SERPRO e Infinity fueron el shu. Daten y Motoca, el ha. En Caffeine Army, rumbo al ri.',
      },
    ],
  },

  stages: { shu: 'seguir la forma', ha: 'romper y adaptar', ri: 'crear el camino' },

  metrics: [
    { prefix: 'R$ ', suffix: ' mil+', label: 'de ahorro en costos', source: 'Blog con IA · Caffeine Army' },
    { prefix: '', suffix: '+', label: 'pedidos leídos al día', source: 'Flujo Bahn · Caffeine Army' },
    { prefix: 'hasta ', suffix: '', label: 'licitaciones leídas por IA', source: 'Frente a 20–40 al día a mano · Daten' },
    { prefix: '', suffix: '+', label: 'automatizaciones entregadas', source: 'Caffeine Army · 2026' },
    { prefix: 'Top ', suffix: '', label: 'entre 500+ alumnos', source: 'Formación Full Stack · Infinity School' },
  ],

  kata: [
    {
      reading: 'muda · desperdicio',
      title: 'Mapear',
      text: 'Antes de automatizar, entiendo. Hablo con quien hace el trabajo, dibujo el proceso tal como es de verdad y encuentro el desperdicio: la hoja de cálculo, el copiar y pegar y el plazo olvidado.',
      node: { name: 'Proceso actual', lines: ['entrada: hoja.xlsx', 'cuello de botella: copiar y pegar', 'riesgo: plazo olvidado'] },
    },
    {
      reading: 'jidoka · automatización con toque humano',
      title: 'Automatizar',
      text: 'Convierto lo manual en flujo con n8n, Python e IA. En Daten, la lectura de licitaciones pasó de 20 a 40 al día a mano a 200 a 500 procesadas por la IA.',
      node: { name: 'IA · lectura de licitaciones', lines: ['modelo: OpenAI', 'entrada: licitacion.pdf', 'salida: datos estructurados'] },
      compare: { before: 'Manual', beforeValue: '20–40 / día', after: 'Con IA', afterValue: '200–500' },
    },
    {
      reading: 'tsuna · conectar',
      title: 'Integrar',
      text: 'Cuando la herramienta lista no basta, programo la integración. APIs REST, webhooks y FastAPI para que Shopify, HubSpot, Slack, Trello y WhatsApp hablen entre sí.',
      node: { name: 'Webhook → API', lines: ['POST /pedidos', 'auth: token', 'retry: 3x'] },
    },
    {
      reading: 'kaizen · mejora continua',
      title: 'Monitorear',
      text: 'Un buen flujo avisa cuando algo se sale del camino. Alertas en Slack y WhatsApp, hojas de cálculo que se arman solas y manejo de errores para que la integración nunca rompa la operación. Cada alerta se convierte en una mejora.',
      node: { name: 'Alerta · Slack', lines: ['si: falla en el pedido', 'arma: hoja de cálculo', 'avisa: equipo responsable'] },
    },
  ],

  experience: {
    caffeine: {
      role: 'Becario de Growth Operations',
      period: 'ago 2026 — actualidad',
      points: [
        'Blog con IA: automaticé el blog con IA en el proceso, generando más de R$ 8 mil de ahorro.',
        'Bahn: flujo que lee más de 1.000 pedidos al día, detecta fallas, arma la hoja de cálculo y envía alertas a Slack.',
        'Creativos: sistema que produce creativos a escala con bajo costo, ahora sumando creación de videos.',
        'Flujos en n8n con APIs y webhooks que integran Shopify, HubSpot y Slack.',
      ],
    },
    motoca: {
      role: 'Desarrollador Junior · Backend',
      period: 'jun — jul 2026',
      points: [
        'Middleware en FastAPI que centraliza la integración con la API de Ituran para consultar usuarios y desbloquear las motos.',
        'Endpoint que valida el CPF (documento fiscal brasileño) y, sin registro, consulta la base de leads de Motoca.',
        'Manejo de errores de comunicación para que la integración nunca rompa el flujo.',
      ],
    },
    daten: {
      role: 'Analista de Inteligencia Artificial',
      period: 'sep 2025 — ene 2026',
      points: [
        'Automatización en la que la IA lee pliegos de licitación en PDF y extrae los datos a Excel: de 200 a 500 licitaciones, frente a 20 a 40 al día a mano.',
        'Integración con Trello (tareas automáticas) y WhatsApp (resultados y plazos).',
        'Reglas de cálculo de plazos que disparan alertas cuando una licitación requiere atención.',
      ],
    },
    serpro: {
      role: 'Becario de Tecnología',
      period: 'mar — sep 2025',
      points: [
        'Análisis de requisitos y prototipos en Figma para Ocorrências, sistema usado por funcionarios públicos federales.',
        'Desarrollo de software, documentación técnica, pruebas y atención a clientes.',
      ],
    },
  },

  education: {
    ucsal: { title: 'Ingeniería de Software', place: 'UCSAL', period: '2025 — 2028', note: 'Grado en curso' },
    infinity: { title: 'Formación Full Stack', place: 'Infinity School', period: 'Concluida', note: 'Top 1 entre 500+ alumnos' },
    lamit: { title: 'LAMIT', place: 'Liga académica', period: 'Miembro', note: 'Programación e innovación' },
    ufba: { title: 'Ingeniería de Computación', place: 'UFBA', period: '4 semestres', note: 'Trasladado a la UCSAL' },
  },

  projects: {
    licitacoes: {
      title: 'Lector de licitaciones con IA',
      org: 'Daten Tecnologia · 2025',
      summary: 'La IA lee el pliego en PDF, extrae lo importante a Excel, crea la tarea en Trello y avisa los plazos por WhatsApp.',
      metric: { value: '200–500', label: 'licitaciones procesadas' },
      flow: ['Pliego PDF', 'IA', 'Excel', 'Trello', 'WhatsApp'],
    },
    bahn: {
      title: 'Bahn · monitor de pedidos',
      org: 'Caffeine Army · 2026',
      summary: 'Lee todos los pedidos del día, encuentra las fallas, arma la hoja de cálculo y envía la alerta a Slack al equipo responsable.',
      metric: { value: '1.000+', label: 'pedidos al día' },
      flow: ['Pedidos', 'Validación', 'Hoja', 'Slack'],
    },
    'blog-ia': {
      title: 'Blog con IA',
      org: 'Caffeine Army · 2026',
      summary: 'Automatización del blog de la empresa con IA integrada en la producción de contenidos.',
      metric: { value: 'R$ 8 mil+', label: 'de ahorro en costos' },
      flow: ['Contenido', 'IA', 'Blog'],
    },
    criativos: {
      title: 'Creativos a escala',
      org: 'Caffeine Army · 2026',
      summary: 'Sistema que produce creativos a escala con bajo costo y que está sumando la creación de videos.',
      metric: { value: 'Escala', label: 'con bajo costo' },
      flow: ['Entrada', 'IA', 'Creativos', 'Videos'],
    },
    ituran: {
      title: 'Middleware Ituran',
      org: 'Motoca · 2026',
      summary: 'Middleware en FastAPI que consulta al usuario por CPF, recurre a la base de leads cuando no hay registro y libera el desbloqueo de la moto.',
      metric: { value: 'FastAPI', label: 'integración resiliente' },
      flow: ['CPF', 'FastAPI', 'Ituran API', 'Desbloqueo'],
    },
    labvivo: {
      title: 'LabVivo',
      org: 'Hackathon · 2026',
      summary: 'Uso consciente del celular en la escuela: el profesor arma un guion de momentos y decide en tiempo real cuándo el celular descansa y cuándo se vuelve laboratorio, con tutor de IA.',
    },
    'controle-gastos': {
      title: 'Control de Gastos',
      org: 'Desafío técnico · 2026',
      summary: 'Sistema full stack de gastos del hogar: personas, ingresos, gastos y totales individuales y generales, con API REST desacoplada.',
    },
    'email-marketing': {
      title: 'Automatización de Email Marketing',
      org: 'Proyecto personal · 2025',
      summary: 'Campañas con listas, campos dinámicos, programación, envío masivo e informes.',
    },
    lucynara: {
      title: 'Lucynara Tambon Abogados',
      org: 'Freelance · 2025',
      summary: 'Sitio institucional para un despacho de abogados, responsive y con formulario de contacto.',
    },
  },

  stack: {
    groups: { auto: 'Automatización e IA', backend: 'Backend', frontend: 'Frontend', data: 'Datos', tools: 'Herramientas' },
    marks: {
      auto: 'jidō · por sí solo',
      backend: 'ura · lo que no se ve',
      frontend: 'omote · lo que se ve',
      data: 'kura · el almacén',
      tools: 'dōgu · herramientas',
    },
    names: { prompt: 'Prompt Eng.', apis: 'APIs REST' },
  },
};

export default es;
