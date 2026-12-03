/*
 * Registro de ícones (24×24).
 * Marcas vêm da simple-icons (CC0). As que a simple-icons não tem (LinkedIn, Slack, OpenAI, C#…)
 * e os ícones de interface são desenhados aqui. `stroke: true` = ícone de traço; senão, preenchido.
 */
import {
  siN8n, siPython, siFastapi, siOpenjdk, siSpringboot, siDotnet, siNodedotjs, siReact, siTypescript,
  siNextdotjs, siTailwindcss, siVite, siPostgresql, siMysql, siSqlite, siGit, siGithub, siPostman,
  siFigma, siShopify, siHubspot, siTrello, siWhatsapp, siInstagram, siGmail,
} from 'simple-icons';

export type IconDef = { path: string; hex?: string; stroke?: boolean };

const brand = (i: { path: string; hex: string }): IconDef => ({ path: i.path, hex: `#${i.hex}` });

export const icons = {
  // marcas
  n8n: brand(siN8n),
  python: brand(siPython),
  fastapi: brand(siFastapi),
  java: { ...brand(siOpenjdk), hex: '#E76F00' },
  spring: brand(siSpringboot),
  dotnet: brand(siDotnet),
  node: brand(siNodedotjs),
  react: brand(siReact),
  typescript: brand(siTypescript),
  next: { ...brand(siNextdotjs), hex: '#EBE5D8' },
  tailwind: brand(siTailwindcss),
  vite: brand(siVite),
  postgres: brand(siPostgresql),
  mysql: brand(siMysql),
  sqlite: { ...brand(siSqlite), hex: '#4FA3D8' },
  git: brand(siGit),
  github: { ...brand(siGithub), hex: '#EBE5D8' },
  postman: brand(siPostman),
  figma: brand(siFigma),
  shopify: brand(siShopify),
  hubspot: brand(siHubspot),
  trello: brand(siTrello),
  whatsapp: brand(siWhatsapp),
  instagram: brand(siInstagram),
  gmail: brand(siGmail),

  // desenhados aqui
  linkedin: {
    hex: '#0A66C2',
    path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z',
  },
  slack: { hex: '#E01E5A', stroke: true, path: 'M9.5 3 7.5 21M16.5 3l-2 18M3.5 8.5H21M3 15.5h17.5' },
  ai: { hex: '#F3B562', path: 'M12 1.8l2.3 6.4 6.5 2.3-6.5 2.3L12 19.2l-2.3-6.4L3.2 10.5l6.5-2.3zM19 15.5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z' },
  csharp: { hex: '#9B4F96', stroke: true, path: 'M12 2.2 20.6 7.1v9.8L12 21.8l-8.6-4.9V7.1zM14.6 9.4a3.6 3.6 0 1 0 0 5.2' },
  webhook: { hex: '#C9A24A', stroke: true, path: 'M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' },
  api: { hex: '#6B95D1', stroke: true, path: 'M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1' },
  prompt: { hex: '#F3B562', stroke: true, path: 'M4 17l6-5-6-5M12 19h8' },
  database: { hex: '#6B95D1', stroke: true, path: 'M4 6c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3zM4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3' },

  // interface
  arrow: { stroke: true, path: 'M5 12h14M13 6l6 6-6 6' },
  external: { stroke: true, path: 'M7 17 17 7M8 7h9v9' },
  up: { stroke: true, path: 'M12 19V5M6 11l6-6 6 6' },
  copy: { stroke: true, path: 'M9 9h11v11H9zM5 15H4V4h11v1' },
  check: { stroke: true, path: 'M4 12.5 9.5 18 20 6.5' },
  mail: { stroke: true, path: 'M3 5h18v14H3zM3.5 6l8.5 7 8.5-7' },
  send: { stroke: true, path: 'M21 3 10 14M21 3l-7 18-4-7-7-4z' },
  close: { stroke: true, path: 'M6 6l12 12M18 6 6 18' },
  globe: { stroke: true, path: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z' },
  sun: { stroke: true, path: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' },
  moon: { stroke: true, path: 'M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z' },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof icons;
