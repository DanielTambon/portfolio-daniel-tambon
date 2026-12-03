// Dados que não mudam com o idioma (links, números, ícones, kanji).
// O texto fica em src/i18n/<idioma>.ts; getSite() junta os dois.
import type { IconName } from './icons';
import type { Dict } from '../i18n/pt';

export const person = {
  name: 'Daniel Tambon',
  katakana: 'ダニエル・タンボン',
  city: 'Salvador, BA',
  coords: '12.97° S · 38.50° W',
  email: 'danieltambon74@gmail.com',
  phone: '5571992854301',
  whatsappLabel: '+55 71 99285-4301',
  links: [
    { label: 'LinkedIn', handle: 'in/daniel-tambon', icon: 'linkedin', href: 'https://www.linkedin.com/in/daniel-tambon/' },
    { label: 'GitHub', handle: 'DanielTambon', icon: 'github', href: 'https://github.com/DanielTambon' },
    { label: 'Instagram', handle: '@_devtambon_', icon: 'instagram', href: 'https://www.instagram.com/_devtambon_/' },
  ] satisfies { label: string; handle: string; icon: IconName; href: string }[],
};

/** Estágios do Shuhari usados na trajetória. */
export const stageMarks = {
  shu: { jp: '守', romaji: 'shu' },
  ha: { jp: '破', romaji: 'ha' },
  ri: { jp: '離', romaji: 'ri' },
} as const;
export type Stage = keyof typeof stageMarks;

const sectionMarks = [
  { id: 'sobre', jp: '一' },
  { id: 'impacto', jp: '二' },
  { id: 'metodo', jp: '三' },
  { id: 'trajetoria', jp: '四' },
  { id: 'projetos', jp: '五' },
  { id: 'stack', jp: '六' },
  { id: 'contato', jp: '七' },
] as const;
export type SectionId = (typeof sectionMarks)[number]['id'];

const whyMarks = [
  { jp: '自働化', romaji: 'jidoka' },
  { jp: '改善', romaji: 'kaizen' },
  { jp: '守破離', romaji: 'shuhari' },
];

/** As 5 lanternas: o número anima de `from` (padrão 0) até `count`. */
const metricValues: { count: number; from?: number }[] = [{ count: 8 }, { count: 1000 }, { count: 500 }, { count: 10 }, { count: 1, from: 500 }];

const kataMarks = [
  { jp: '無駄' },
  { jp: '自働', compare: { before: 8, after: 100 } },
  { jp: '繋' },
  { jp: '改善' },
];

const experienceBase = [
  { id: 'caffeine', company: 'Caffeine Army', stage: 'ri', current: true, tags: ['n8n', 'IA', 'Webhooks', 'Shopify', 'HubSpot', 'Slack'] },
  { id: 'motoca', company: 'Motoca', stage: 'ha', tags: ['Python', 'FastAPI', 'APIs REST', 'Integração'] },
  { id: 'daten', company: 'Daten Tecnologia', stage: 'ha', tags: ['n8n', 'OpenAI', 'Python', 'Prompt Engineering'] },
  { id: 'serpro', company: 'SERPRO', stage: 'shu', tags: ['Figma', 'UX/UI', 'Requisitos', 'Documentação'] },
] as const;

const educationBase = [{ id: 'ucsal' }, { id: 'infinity', highlight: true }, { id: 'lamit' }, { id: 'ufba' }] as const;

type ProjectBase = {
  slug: keyof Dict['projects'];
  kind: 'automacao' | 'codigo';
  image?: 'labvivo';
  stack: string[];
  links?: { live?: string; github?: string };
};

const projectBase: ProjectBase[] = [
  { slug: 'licitacoes', kind: 'automacao', stack: ['n8n', 'OpenAI', 'Python', 'Webhooks'] },
  { slug: 'bahn', kind: 'automacao', stack: ['n8n', 'Shopify', 'Slack', 'APIs REST'] },
  { slug: 'blog-ia', kind: 'automacao', stack: ['n8n', 'OpenAI', 'Prompt Engineering'] },
  { slug: 'criativos', kind: 'automacao', stack: ['n8n', 'IA generativa', 'APIs'] },
  { slug: 'ituran', kind: 'automacao', stack: ['Python', 'FastAPI', 'APIs REST'] },
  {
    slug: 'labvivo',
    kind: 'codigo',
    image: 'labvivo',
    stack: ['Next.js 16', 'React 19', 'Tailwind v4', 'Neon Postgres', 'Drizzle', 'OpenAI'],
    links: { live: 'https://lab-vivo.vercel.app', github: 'https://github.com/DanielTambon/LabVivo' },
  },
  {
    slug: 'controle-gastos',
    kind: 'codigo',
    stack: ['C#', '.NET 8', 'EF Core', 'SQLite', 'React', 'TypeScript'],
    links: { github: 'https://github.com/DanielTambon/ControleGastos' },
  },
  {
    slug: 'email-marketing',
    kind: 'codigo',
    stack: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui', 'Vite'],
    links: { github: 'https://github.com/DanielTambon/software-de-automatizacao-de-email-markeitng' },
  },
  {
    slug: 'lucynara',
    kind: 'codigo',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: { live: 'https://lucynaratambonadvocacia.pages.net.br', github: 'https://github.com/DanielTambon/Lucynara_Tambon_Advocacia' },
  },
];

type StackKey = keyof Dict['stack']['groups'];
const stackBase: { key: StackKey; jp: string; items: { name: string; icon: IconName; t?: keyof Dict['stack']['names'] }[] }[] = [
  {
    key: 'auto',
    jp: '自動',
    items: [
      { name: 'n8n', icon: 'n8n' },
      { name: 'OpenAI', icon: 'ai' },
      { name: 'Prompt Eng.', icon: 'prompt', t: 'prompt' },
      { name: 'Webhooks', icon: 'webhook' },
      { name: 'APIs REST', icon: 'api', t: 'apis' },
    ],
  },
  {
    key: 'backend',
    jp: '裏',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'spring' },
      { name: 'C#', icon: 'csharp' },
      { name: '.NET', icon: 'dotnet' },
      { name: 'Node.js', icon: 'node' },
    ],
  },
  {
    key: 'frontend',
    jp: '表',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Next.js', icon: 'next' },
      { name: 'Tailwind', icon: 'tailwind' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    key: 'data',
    jp: '蔵',
    items: [
      { name: 'SQL', icon: 'database' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
  {
    key: 'tools',
    jp: '道具',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Figma', icon: 'figma' },
      { name: 'Shopify', icon: 'shopify' },
      { name: 'HubSpot', icon: 'hubspot' },
      { name: 'Slack', icon: 'slack' },
      { name: 'Trello', icon: 'trello' },
    ],
  },
];

/** Linhas do "rio de texto" da seção Stack (nomes próprios, iguais em todo idioma). */
export const river = [
  ['n8n', 'OpenAI', 'Webhooks', 'Prompt Engineering'],
  ['Python', 'FastAPI', 'Java', 'Spring Boot'],
  ['React', 'TypeScript', 'PostgreSQL', 'Tailwind'],
];

/** Junta os dados fixos com o texto do idioma. */
export function getSite(t: Dict) {
  const sections = sectionMarks.map((s) => ({ ...s, label: t.sections[s.id] }));
  return {
    person,
    profile: { ...person, ...t.profile },
    contact: {
      email: person.email,
      whatsapp: `https://wa.me/${person.phone}?text=${encodeURIComponent(t.ui.whatsappText)}`,
      whatsappLabel: person.whatsappLabel,
      links: person.links,
    },
    why: { intro: t.why.intro, items: whyMarks.map((m, i) => ({ ...m, ...t.why.items[i] })) },
    stages: Object.fromEntries(
      (Object.keys(stageMarks) as Stage[]).map((k) => [k, { ...stageMarks[k], label: t.stages[k] }]),
    ) as Record<Stage, { jp: string; romaji: string; label: string }>,
    sections,
    section: (id: SectionId) => sections.find((s) => s.id === id)!,
    metrics: metricValues.map((m, i) => ({ ...m, ...t.metrics[i] })),
    kata: kataMarks.map((k, i) => {
      const tx = t.kata[i] as Dict['kata'][number] & { compare?: { before: string; beforeValue: string; after: string; afterValue: string } };
      return {
        jp: k.jp,
        reading: tx.reading,
        title: tx.title,
        text: tx.text,
        node: tx.node,
        compare:
          k.compare && tx.compare
            ? {
                before: { label: tx.compare.before, value: tx.compare.beforeValue, pct: k.compare.before },
                after: { label: tx.compare.after, value: tx.compare.afterValue, pct: k.compare.after },
              }
            : undefined,
      };
    }),
    experience: experienceBase.map((e) => ({ ...e, ...t.experience[e.id], place: person.city })),
    education: educationBase.map((e) => ({ highlight: false, ...e, ...t.education[e.id] })),
    projects: projectBase.map((p) => {
      const tx = t.projects[p.slug] as { title: string; org: string; summary: string; metric?: { value: string; label: string }; flow?: string[] };
      const links = [
        p.links?.live && { label: t.ui.projects.live, href: p.links.live, icon: 'external' as IconName },
        p.links?.github && { label: 'GitHub', href: p.links.github, icon: 'github' as IconName },
      ].filter(Boolean) as { label: string; href: string; icon: IconName }[];
      return { ...p, ...tx, links: links.length ? links : undefined };
    }),
    stack: stackBase.map((g) => ({
      key: g.key,
      jp: g.jp,
      group: t.stack.groups[g.key],
      mark: t.stack.marks[g.key],
      items: g.items.map((it) => ({ ...it, name: it.t ? t.stack.names[it.t] : it.name })),
    })),
    river,
  };
}
export type Site = ReturnType<typeof getSite>;
