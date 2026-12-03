/* =====================================================================
   道 · Movimento do portfólio
   Lenis (rolagem suave) + GSAP ScrollTrigger + SplitText.
   Tudo respeita prefers-reduced-motion: sem animação, o conteúdo
   aparece estático e os vídeos ficam no pôster.
   ===================================================================== */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);
// no celular, a barra de endereço muda a altura da tela ao rolar: não recalcula tudo por isso
ScrollTrigger.config({ ignoreMobileResize: true });

/** devolve a vez para o navegador entre etapas pesadas (menos travadas no carregamento) */
const yieldToMain = () =>
  new Promise<void>((resolve) => {
    const sch = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
    if (sch?.yield) sch.yield().then(resolve);
    else setTimeout(resolve, 0);
  });

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const WIDE = '(min-width: 961px)';
const NARROW = '(max-width: 960px)';

const $ = <T extends Element = HTMLElement>(sel: string, el: ParentNode = document) => el.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(sel));
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const intl = root.lang || 'pt-BR';
const fmt = (n: number) => Math.round(n).toLocaleString(intl);
// economia de dados: sem vídeo, fica o pôster
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

type UiStrings = {
  state: { idle: string; running: string; done: string };
  home: string;
  copied: string;
  mail: { sending: string; ok: string; error: string; required: string };
  theme: { toLight: string; toDark: string };
};
const strings: UiStrings = JSON.parse(document.getElementById('ui-strings')?.textContent || '{}');

let lenis: Lenis | null = null;
const afterReady: (() => void)[] = [];

/* ------------------------------------------------------------ rolagem suave */
function initLenis() {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToTarget(hash: string) {
  const target: HTMLElement | number | null = hash === '#topo' ? 0 : $(hash);
  if (target === null) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.6 });
  else if (typeof target === 'number') scrollTo({ top: target });
  else target.scrollIntoView();
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
  if (!a) return;
  const hash = a.getAttribute('href')!;
  if (hash.length < 2) return;
  e.preventDefault();
  closeMenu();
  scrollToTarget(hash);
});

/* ------------------------------------------------------------ preloader */
function runPreloader(): Promise<void> {
  const el = $('.preloader');
  const done = () => {
    el?.remove();
    document.body.classList.remove('is-loading');
  };
  if (!el || reduce) {
    done();
    return Promise.resolve();
  }
  const seen = sessionStorage.getItem('dt-seen') === '1';
  sessionStorage.setItem('dt-seen', '1');
  // no celular a abertura é mais curta: o conteúdo aparece antes
  const dur = seen ? 0.8 : matchMedia(NARROW).matches ? 1.2 : 1.8;
  const count = $('.preloader__count', el)!;
  const counter = { v: 0 };

  return new Promise((resolve) => {
    const tl = gsap.timeline({
      onComplete: () => {
        done();
        resolve();
      },
    });
    tl.to('.preloader__stroke', { strokeDashoffset: 0, duration: dur, ease: 'power2.inOut' }, 0)
      .to(counter, {
        v: 100, duration: dur, ease: 'power2.inOut',
        onUpdate: () => { count.textContent = String(Math.round(counter.v)).padStart(2, '0'); },
      }, 0)
      .to('.preloader__mark', { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }, dur * 0.55)
      .add(() => resolve(), `>-0.15`)
      .to(el, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, '+=0.15');
  });
}

/* ------------------------------------------------------------ vídeos guiados pela rolagem */
type ScrubOpts = {
  trigger: Element;
  start: string;
  end: string;
  pin?: boolean;
  onUpdate?: (p: number) => void;
  /** converte o progresso da rolagem no progresso do vídeo (padrão: igual) */
  map?: (p: number) => number;
};

function prepareVideo(video: HTMLVideoElement) {
  const tall = matchMedia('(max-aspect-ratio: 1/1)').matches;
  const src = (tall ? video.dataset.srcTall : video.dataset.srcWide) ?? video.dataset.srcWide;
  if (!src || video.dataset.loaded || saveData) return;
  video.dataset.loaded = '1';
  video.preload = 'auto';
  video.src = src;
  video.addEventListener('loadeddata', () => video.classList.add('is-ready'), { once: true });
  video.load();
}

function scrubVideo(video: HTMLVideoElement, opts: ScrubOpts) {
  let target = 0;
  let current = 0;

  // vídeos fora do topo só baixam quando estão perto da tela
  ScrollTrigger.create({
    trigger: opts.trigger,
    start: 'top bottom+=120%',
    once: true,
    onEnter: () => prepareVideo(video),
  });

  ScrollTrigger.create({
    trigger: opts.trigger,
    start: opts.start,
    end: opts.end,
    pin: opts.pin,
    scrub: true,
    onUpdate: (self) => {
      target = opts.map ? opts.map(self.progress) : self.progress;
      opts.onUpdate?.(self.progress);
    },
  });

  // só trabalha enquanto o vídeo está perto da tela
  let near = false;
  ScrollTrigger.create({ trigger: opts.trigger, start: 'top bottom', end: 'bottom top', onToggle: (self) => (near = self.isActive) });

  gsap.ticker.add(() => {
    if (!near && Math.abs(target - current) < 0.001) return;
    const d = video.duration;
    if (!d || Number.isNaN(d)) return;
    current += (target - current) * 0.16;
    const t = current * (d - 0.05);
    if (Math.abs(video.currentTime - t) > 1 / 60) video.currentTime = t;
  });

  // iOS só permite buscar quadros depois de um play iniciado pelo usuário
  addEventListener('touchstart', () => video.play().then(() => video.pause()).catch(() => {}), { once: true, passive: true });
}

/* ------------------------------------------------------------ hero */
function heroIntroSetup() {
  gsap.set('.hero__line > span', { yPercent: 110 });
  gsap.set('.hero__kicker, .hero__row, .hero__hud, .hero__vertical, .hero__cue', { opacity: 0, y: 24 });
}
function heroIntroPlay() {
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .to('.hero__line > span', { yPercent: 0, duration: 1.4, stagger: 0.12 })
    .to('.hero__kicker, .hero__hud', { opacity: 1, y: 0, duration: 1 }, 0.3)
    .to('.hero__row', { opacity: 1, y: 0, duration: 1 }, 0.5)
    .to('.hero__vertical, .hero__cue', { opacity: 1, y: 0, duration: 1.2 }, 0.7);
}

function initHero() {
  const hero = $('.hero')!;
  const video = $<HTMLVideoElement>('.hero__video')!;
  // o vídeo do hero só começa a baixar depois que a página aparece (o pôster segura até lá)
  afterReady.push(() => prepareVideo(video));
  const state = $('.hero__state');
  scrubVideo(video, {
    trigger: hero,
    start: 'top top',
    end: '+=170%',
    pin: true,
    onUpdate: (p) => {
      if (state) state.textContent = p < 0.98 ? (p > 0.02 ? strings.state.running : strings.state.idle) : strings.state.done;
    },
  });
  gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: '+=170%', scrub: true } })
    .to('.hero__copy', { yPercent: -18, opacity: 0, ease: 'none', duration: 0.5 }, 0.15)
    .to('.hero__hud, .hero__cue', { opacity: 0, ease: 'none', duration: 0.3 }, 0.1)
    .to('.hero__vertical', { yPercent: -60, opacity: 0, ease: 'none', duration: 0.6 }, 0.2)
    .to('.hero__shade', { opacity: 0.55, ease: 'none', duration: 0.6 }, 0.3);
}

/* ------------------------------------------------------------ textos */
function initText() {
  // manifesto: acende palavra por palavra (Lando)
  $$('[data-words]:not([data-words="gate"])').forEach((el) => {
    const split = SplitText.create(el, { type: 'words', wordsClass: 'word' });
    gsap.to(split.words, {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 40%', scrub: true },
    });
  });

  // títulos em linhas mascaradas
  $$('.impact__title, .contact__title').forEach((title) => {
    gsap.from($$('.split-line > span', title), {
      yPercent: 110,
      duration: 1.3,
      stagger: 0.12,
      ease: 'power4.out',
      scrollTrigger: { trigger: title, start: 'top 82%' },
    });
  });

  // revelação genérica
  ScrollTrigger.batch('[data-rv]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => batch.forEach((el, i) => setTimeout(() => el.classList.add('rv-in'), i * 90)),
  });

  // foto com revelação em tinta
  $$('[data-ink]').forEach((fig) => {
    const img = $('img', fig);
    gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 78%' } })
      .fromTo(
        fig,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut', clearProps: 'clipPath' },
      )
      .from(img, { scale: 1.3, duration: 2, ease: 'power3.out' }, 0)
      .from('.about__hanko', { scale: 1.8, rotate: -24, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, 1.1);
  });
}

/* ------------------------------------------------------------ 門 portões: o pergaminho que se abre */
const nightZones = new Set<Element>();
const navEl = $('.nav');
const syncNavNight = () => navEl?.classList.toggle('night', nightZones.size > 0);
const setNight = (el: Element, on: boolean) => {
  if (on) nightZones.add(el);
  else nightZones.delete(el);
  syncNavNight();
};

function initGates() {
  $$('[data-gate]').forEach((gate) => {
    const stage = $('.gate__stage', gate)!;
    const frame = $('.gate__frame', gate)!;
    const video = $<HTMLVideoElement>('.gate__video', gate)!;
    const ambient = $<HTMLCanvasElement>('.gate__ambient', gate);
    const [rollTop, rollBottom] = $$('.gate__roller', gate);
    const cap = $('.gate__cap', gate)!;
    const copy = $('.gate__copy', gate)!;
    const words = $('[data-words="gate"]', gate);
    const split = words ? SplitText.create(words, { type: 'words', wordsClass: 'word' }) : null;

    // geometria: aberto (lido do CSS) e fechado (rolo 9:16 no centro da tela)
    let W = 0;
    let H = 0;
    let wide = true;
    const open = { x: 0, y: 0, w: 0, h: 0 };
    const shut = { x: 0, y: 0, w: 0, h: 0 };
    const measure = () => {
      frame.style.transform = '';
      frame.style.clipPath = '';
      W = stage.clientWidth;
      H = stage.clientHeight;
      wide = W > H;
      const s = stage.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      Object.assign(open, { x: f.left - s.left, y: f.top - s.top, w: f.width, h: f.height });
      let h = Math.min(H * 0.66, 700);
      let w = (h * 9) / 16;
      if (w > W * 0.72) {
        w = W * 0.72;
        h = (w * 16) / 9;
      }
      // na tela deitada o rolo fechado é o próprio pergaminho aberto em escala (mesma proporção)
      if (wide) {
        const k = h / open.h;
        w = open.w * k;
      }
      Object.assign(shut, { x: (W - w) / 2, y: (H - h) / 2, w, h });
    };

    const state = { roll: 0, move: 0 };
    let inView = false;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const render = () => {
      const { roll, move } = state;
      const fr = 0.08 + 0.92 * roll; // parte desenrolada
      const x = lerp(shut.x, open.x, move);
      const y = lerp(shut.y, open.y, move);
      const w = lerp(shut.w, open.w, move);
      const h = lerp(shut.h, open.h, move);
      const shown = h * fr;

      if (wide) {
        const k = w / open.w;
        frame.style.transform = `translate(${(x - open.x).toFixed(1)}px, ${(y - open.y).toFixed(1)}px) scale(${k.toFixed(4)})`;
        frame.style.clipPath = `inset(0 0 ${((1 - fr) * open.h).toFixed(1)}px 0)`;
        stage.style.setProperty('--ambient', move.toFixed(3));
      } else {
        // em pé: o recorte da tela cheia faz o papel do pergaminho
        const bottom = H - (y + shown);
        frame.style.clipPath = `inset(${y.toFixed(1)}px ${x.toFixed(1)}px ${bottom.toFixed(1)}px ${x.toFixed(1)}px round ${(4 * (1 - move)).toFixed(1)}px)`;
      }

      const rw = w + 26;
      const fade = String(1 - clamp01((move - 0.55) / 0.3));
      for (const r of [rollTop, rollBottom]) {
        r.style.setProperty('--roller-w', `${rw.toFixed(1)}px`);
        r.style.setProperty('--roller-x', `${(x - 13).toFixed(1)}px`);
        r.style.opacity = wide ? '1' : fade;
      }
      rollTop.style.setProperty('--roller-y', `${(y - 8).toFixed(1)}px`);
      rollBottom.style.setProperty('--roller-y', `${(y + shown - 4).toFixed(1)}px`);
      cap.style.setProperty('--cap-w', `${w.toFixed(1)}px`);
      cap.style.setProperty('--cap-x', `${x.toFixed(1)}px`);
      cap.style.setProperty('--cap-y', `${(y + shown + 20).toFixed(1)}px`);
      cap.style.opacity = String(clamp01(roll * 3) * (1 - clamp01(move / 0.35)));
      setNight(gate, inView && (wide || move > 0.55));
    };
    measure();
    render();
    ScrollTrigger.addEventListener('refreshInit', measure);
    ScrollTrigger.addEventListener('refresh', render);

    // luz ambiente: o quadro atual do vídeo em 18×12 px, ampliado e borrado pelo CSS
    if (ambient) {
      const ctx = ambient.getContext('2d', { alpha: false });
      const paint = (src: CanvasImageSource) => {
        if (!wide || !ctx) return;
        try {
          ctx.drawImage(src, 0, 0, ambient.width, ambient.height);
        } catch {}
      };
      const poster = new Image();
      poster.onload = () => paint(poster);
      poster.src = video.poster;
      let queued = false;
      video.addEventListener('seeked', () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          paint(video);
        });
      });
      video.addEventListener('loadeddata', () => paint(video));
    }

    const end = '+=240%';
    scrubVideo(video, { trigger: gate, start: 'top top', end, pin: true });
    ScrollTrigger.create({
      trigger: gate,
      start: 'top top+=40',
      end: () => `+=${innerHeight * 3.4}`,
      invalidateOnRefresh: true,
      onToggle: (self) => {
        inView = self.isActive;
        render();
      },
    });

    // 0–0,2: o rolo desce · 0,2–0,52: o pergaminho vai para o lugar · depois o texto
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: gate, start: 'top top', end, scrub: 0.5 },
    });
    tl.to(state, { roll: 1, duration: 0.2, ease: 'power2.out', onUpdate: render }, 0)
      .to(state, { move: 1, duration: 0.32, ease: 'power3.inOut', onUpdate: render }, 0.2)
      .fromTo(copy, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: 'power2.out' }, 0.46);
    if (split) {
      const n = split.words.length;
      tl.to(split.words, { opacity: 1, duration: 0.04, stagger: 0.34 / Math.max(1, n) }, 0.54);
    }
    tl.to({}, { duration: 0.04 }, 0.96);
  });
}

/* cenas noturnas fixas (hero, corte, contato) também deixam o menu claro */
function initNightNav() {
  $$('.hero, .cut, .contact').forEach((el) => {
    // seções fixadas (pin) ficam dentro de um pin-spacer, que tem a altura total do trecho
    const box = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
    ScrollTrigger.create({
      trigger: box,
      start: 'top top+=40',
      end: 'bottom top+=40',
      onToggle: (self) => setNight(el, self.isActive),
    });
  });
}

/* ------------------------------------------------------------ impacto: as 5 lanternas */
function initImpact(mm: gsap.MatchMedia) {
  const items = $$('.impact__item');
  const data = items.map((item) => {
    const countEl = $('.impact__count', item)!;
    return {
      item,
      countEl,
      lantern: $('.lantern', item)!,
      from: Number(countEl.dataset.from ?? 0),
      to: Number(countEl.dataset.count),
    };
  });
  const render = (d: (typeof data)[number], local: number) => {
    d.lantern.style.setProperty('--lit', local.toFixed(3));
    d.countEl.textContent = fmt(d.from + (d.to - d.from) * (1 - Math.pow(1 - local, 3)));
    d.item.classList.toggle('is-lit', local > 0.6);
    d.lantern.classList.toggle('is-lit', local > 0.6);
  };
  data.forEach((d) => render(d, 0));

  mm.add(WIDE, () => {
    const wire = $('.impact__wire span')!;
    ScrollTrigger.create({
      trigger: '.impact',
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        gsap.set(wire, { scaleX: clamp01(p / 0.92) });
        data.forEach((d, i) => render(d, clamp01((p - 0.04 - i * 0.17) / 0.17)));
      },
    });
  });

  mm.add(NARROW, () => {
    gsap.to('.impact__wire span', {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.impact__row', start: 'top 70%', end: 'bottom 60%', scrub: true },
    });
    data.forEach((d) => {
      const obj = { v: 0 };
      ScrollTrigger.create({
        trigger: d.item,
        start: 'top 72%',
        once: true,
        onEnter: () => gsap.to(obj, { v: 1, duration: 1.8, ease: 'power2.out', onUpdate: () => render(d, obj.v) }),
      });
    });
  });
}

/* ------------------------------------------------------------ método: os 4 katas */
function initMethod(mm: gsap.MatchMedia) {
  mm.add(WIDE, () => {
    const chapters = $$('.method__chapter');
    const steps = $$('.method__step');
    gsap.set(chapters.slice(1), { autoAlpha: 0, y: 50 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.method',
        start: 'top top',
        end: '+=320%',
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const idx = Math.min(chapters.length - 1, Math.floor(self.progress * chapters.length));
          steps.forEach((s, i) => s.classList.toggle('is-active', i <= idx));
        },
      },
    });
    tl.to('.method__rail-line span', { scaleY: 1, ease: 'none', duration: chapters.length }, 0);
    chapters.forEach((ch, i) => {
      if (i === 0) return;
      tl.to(chapters[i - 1], { autoAlpha: 0, y: -50, duration: 0.22 }, i - 0.25)
        .to(ch, { autoAlpha: 1, y: 0, duration: 0.25 }, i);
    });
  });

  mm.add(NARROW, () => {
    $$('.method__chapter').forEach((ch) => {
      gsap.from(ch, { opacity: 0, y: 60, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ch, start: 'top 82%' } });
    });
  });

  // barras de antes × depois crescem quando aparecem
  $$('.node__fill').forEach((bar) => {
    gsap.from(bar, { width: 0, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: bar, start: 'top 90%' } });
  });
}

/* ------------------------------------------------------------ trajetória */
function initJourney() {
  gsap.to('.journey__line span', {
    scaleY: 1,
    ease: 'none',
    scrollTrigger: { trigger: '.journey__path', start: 'top 60%', end: 'bottom 60%', scrub: true },
  });
  $$('.journey__stop').forEach((stop) => {
    ScrollTrigger.create({
      trigger: stop,
      start: 'top 60%',
      onEnter: () => stop.classList.add('is-lit'),
      onLeaveBack: () => stop.classList.remove('is-lit'),
    });
  });
}

/* ------------------------------------------------------------ projetos: trilha horizontal */
function initProjects(mm: gsap.MatchMedia) {
  mm.add(WIDE, () => {
    const track = $('.projects__track')!;
    const bar = $('.projects__progress span')!;
    const distance = () => track.scrollWidth - innerWidth;
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.projects__pin',
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
      },
    });
  });
  mm.add(NARROW, () => {
    $$('.work').forEach((w) => {
      gsap.from(w, { opacity: 0, y: 50, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: w, start: 'top 88%' } });
    });
  });
}

/* ------------------------------------------------------------ stack: rio de texto */
function initStack() {
  $$('.river__line').forEach((line) => {
    const dir = Number(line.dataset.river);
    gsap.fromTo(
      line,
      { xPercent: dir > 0 ? -22 : 0 },
      {
        xPercent: dir > 0 ? 0 : -22,
        ease: 'none',
        scrollTrigger: { trigger: '.river', start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

/* ------------------------------------------------------------ contato */
function initContact() {
  gsap.fromTo(
    '.contact__bg img',
    { scale: 1.25 },
    { scale: 1, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true } },
  );
}

/* ------------------------------------------------------------ navegação: seção atual + progresso */
let currentSection = '';
function initNav() {
  const jp = $('.nav__jp');
  const label = $('.nav__label');
  let want = { j: '', l: '' };
  const setCurrent = (j: string, l: string) => {
    if (!jp || !label) return;
    want = { j, l };
    gsap.killTweensOf([jp, label]);
    if (label.textContent === l) {
      gsap.to([jp, label], { opacity: 1, y: 0, duration: 0.2 });
      return;
    }
    gsap.to([jp, label], {
      opacity: 0, y: -8, duration: 0.2,
      onComplete: () => {
        jp.textContent = want.j;
        label.textContent = want.l;
        gsap.fromTo([jp, label], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 });
      },
    });
  };
  $$('[data-section]').forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => {
        if (self.isActive) setCurrent(sec.dataset.jp ?? '', sec.dataset.label ?? '');
        else if (sec === $('[data-section]') && self.direction < 0) setCurrent('道', strings.home);
        if (self.isActive) currentSection = sec.id;
        else if (sec === $('[data-section]') && self.direction < 0) currentSection = '';
      },
    });
  });

  gsap.to('.progress span', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
  });
}

/* ------------------------------------------------------------ menu */
const menu = $('.menu');
const menuBtn = $('.nav__menu');
let menuOpen = false;
if (menu) menu.inert = true;

function setMenu(open: boolean) {
  if (!menu || !menuBtn || open === menuOpen) return;
  menuOpen = open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-hidden', String(!open));
  menu.inert = !open;
  setNight(menu, open);
  if (open) lenis?.stop();
  else lenis?.start();
  const links = $$('.menu__links a', menu);
  const extras = $$('.menu__panel > .label, .menu__langs, .menu__foot', menu);
  gsap.killTweensOf([menu, ...links, ...extras]);
  if (reduce) {
    gsap.set(menu, { clipPath: open ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', visibility: open ? 'visible' : 'hidden', opacity: 1 });
    return;
  }
  if (open) {
    // a cortina desce; os links sobem de dentro das linhas
    gsap.set(menu, { visibility: 'visible', opacity: 1 });
    gsap.to(menu, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power4.inOut' });
    gsap.fromTo(links, { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.045, delay: 0.28, ease: 'power4.out' });
    gsap.fromTo(extras, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06, delay: 0.45, ease: 'power3.out' });
  } else {
    // os links saem primeiro e a cortina sobe por cima deles
    gsap.to(links, { yPercent: -105, duration: 0.4, stagger: 0.025, ease: 'power3.in' });
    gsap.to(extras, { autoAlpha: 0, duration: 0.25 });
    gsap.to(menu, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.75,
      delay: 0.12,
      ease: 'power4.inOut',
      onComplete: () => gsap.set(menu, { visibility: 'hidden' }),
    });
  }
}
function closeMenu() {
  setMenu(false);
}
menuBtn?.addEventListener('click', () => setMenu(!menuOpen));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMenu();
});

/* ------------------------------------------------------------ cursor + magnetismo */
function initCursor() {
  if (!finePointer || reduce) return;
  root.classList.add('has-cursor');
  const dot = $('.cursor')!;
  const ring = $('.cursor-ring')!;
  const pos = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { ...pos };
  addEventListener('pointermove', (e) => {
    pos.x = e.clientX;
    pos.y = e.clientY;
  });
  gsap.ticker.add(() => {
    ringPos.x += (pos.x - ringPos.x) * 0.15;
    ringPos.y += (pos.y - ringPos.y) * 0.15;
    dot.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px) translate(-50%, -50%)`;
  });
  document.addEventListener('pointerover', (e) => {
    const hit = (e.target as Element).closest('a, button, [data-tilt]');
    ring.classList.toggle('is-active', !!hit);
  });

  $$('.btn, [data-magnetic]').forEach((el) => {
    const strength = el.hasAttribute('data-magnetic') ? 0.12 : 0.28;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - (r.left + r.width / 2)) * strength,
        y: (e.clientY - (r.top + r.height / 2)) * strength,
        duration: 0.5,
        ease: 'power3.out',
      });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' }));
  });
}

/* ------------------------------------------------------------ copiar e-mail */
$$<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const text = $('.btn__text', btn);
  const original = text?.textContent ?? '';
  const setText = (t: string) => {
    if (!text) return;
    text.textContent = t;
    text.dataset.text = t;
  };
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      setText(strings.copied);
      btn.classList.add('is-done');
    } catch {
      location.href = `mailto:${btn.dataset.copy}`;
    }
    setTimeout(() => {
      setText(original);
      btn.classList.remove('is-done');
    }, 2200);
  });
});

/* ------------------------------------------------------------ botões e cards vivos */
function initPointerFx() {
  // a tinta do botão nasce no ponto onde o cursor entra e sai pelo ponto onde ele sai
  $$('[data-btn]').forEach((btn) => {
    const at = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      btn.style.setProperty('--x', `${e.clientX - r.left}px`);
      btn.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    btn.addEventListener('pointerenter', at);
    btn.addEventListener('pointerleave', at);
  });

  // lanterna que segue o cursor dentro dos cards
  $$('.spot').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  // inclinação 3D suave
  if (!finePointer || reduce) return;
  $$('[data-tilt]').forEach((card) => {
    gsap.set(card, { transformPerspective: 900 });
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rx(-py * 7);
      ry(px * 7);
    });
    card.addEventListener('pointerleave', () => {
      rx(0);
      ry(0);
    });
  });
}

/* ------------------------------------------------------------ kanji pintado a pincel */
function initBrush() {
  $$('[data-brush]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(0% 0% 100% 0%)', filter: 'blur(8px)', opacity: 0.4 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        filter: 'blur(0px)',
        opacity: 1,
        duration: 1.5,
        ease: 'power3.inOut',
        clearProps: 'clipPath,filter',
        scrollTrigger: { trigger: el, start: 'top 85%' },
      },
    );
  });
}

/* ------------------------------------------------------------ 斬 · o corte */
type Mote = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; rot: number; kind: 0 | 1 | 2 };

function initCut() {
  const section = $('.cut');
  if (!section) return;
  const stage = $('.cut__stage', section)!;
  const katana = $('.cut__katana', section)!;
  const canvas = $<HTMLCanvasElement>('.cut__wind', section)!;
  const ctx = canvas.getContext('2d')!;
  const slash = $('.cut__slash', section)!;

  // ângulo do corte em pixels reais (a linha do SVG cai 25% da altura ao longo de 108% da largura)
  let W = 0;
  let H = 0;
  let dpr = 1;
  const measure = () => {
    W = stage.clientWidth;
    H = stage.clientHeight;
    dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const deg = (Math.atan2(-0.25 * H, 1.08 * W) * 180) / Math.PI;
    stage.style.setProperty('--cut-angle', `${deg.toFixed(2)}deg`);
  };
  measure();
  ScrollTrigger.addEventListener('refreshInit', measure);

  /* vento: pétalas e riscos de ar, com rajada no instante do corte */
  const motes: Mote[] = [];
  let gust = 0;
  const spawn = (kind: Mote['kind'], x = -20, y = Math.random() * H): Mote => ({
    x, y,
    vx: kind === 1 ? 6 + Math.random() * 6 : 0.6 + Math.random() * 1.2,
    vy: kind === 1 ? -0.4 : 0.15 + Math.random() * 0.4,
    life: 0,
    max: kind === 1 ? 50 + Math.random() * 30 : 600,
    size: kind === 1 ? 60 + Math.random() * 140 : 2 + Math.random() * 3.5,
    rot: Math.random() * Math.PI,
    kind,
  });
  for (let i = 0; i < 36; i++) motes.push(spawn(0, Math.random() * W));
  const mirrored = section.classList.contains('cut--samurai');
  const cutY = () => {
    const v = parseFloat(getComputedStyle(stage).getPropertyValue('--cy'));
    return Number.isFinite(v) ? v / 100 : 0.5;
  };
  const lineY = (x: number) => {
    const cy = mirrored ? cutY() : 0.5;
    return H * (mirrored ? cy - 0.116 + 0.232 * (x / W) : 0.616 - 0.232 * (x / W));
  };
  const burst = () => {
    gust = 1;
    for (let i = 0; i < 70; i++) {
      const x = Math.random() * W;
      const m = spawn(2, x, lineY(x));
      const side = Math.random() < 0.5 ? -1 : 1;
      m.vx = 4 + Math.random() * 8;
      m.vy = side * (1 + Math.random() * 3.5);
      m.max = 40 + Math.random() * 40;
      m.size = 1 + Math.random() * 2;
      motes.push(m);
    }
    for (let i = 0; i < 10; i++) motes.push(spawn(1, -100, Math.random() * H));
  };

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    gust *= 0.97;
    if (Math.random() < 0.04 + gust * 0.5) motes.push(spawn(1, -100));
    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i];
      m.life++;
      const boost = 1 + gust * 5;
      m.x += m.vx * (m.kind === 0 ? boost : 1);
      m.y += m.vy + (m.kind === 0 ? Math.sin((m.life + m.rot * 50) / 40) * 0.4 : 0);
      m.rot += 0.02 * boost;
      const fade = Math.min(1, m.life / 20) * Math.min(1, (m.max - m.life) / 20);
      if (m.kind === 0) {
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.rot);
        ctx.fillStyle = `rgba(217, 69, 43, ${0.55 * fade})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, m.size * 1.6, m.size * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (m.x > W + 30 || m.y > H + 30) Object.assign(m, spawn(0));
        continue;
      }
      if (m.life > m.max || m.x > W + 200) {
        motes.splice(i, 1);
        continue;
      }
      if (m.kind === 1) {
        const g = ctx.createLinearGradient(m.x - m.size, m.y, m.x, m.y);
        g.addColorStop(0, 'rgba(235, 229, 216, 0)');
        g.addColorStop(1, `rgba(235, 229, 216, ${0.22 * fade})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(m.x - m.size, m.y + m.size * 0.04);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(255, 214, 150, ${0.9 * fade})`;
        ctx.fillRect(m.x, m.y, m.size * 3, m.size * 0.6);
      }
    }
  };
  let running = false;
  ScrollTrigger.create({
    trigger: section,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      if (self.isActive && !running) gsap.ticker.add(draw);
      else if (!self.isActive && running) gsap.ticker.remove(draw);
      running = self.isActive;
    },
  });

  /* a coreografia do corte, guiada pela rolagem */
  const titleLines = $$('.cut__title .split-line > span', section);
  gsap.set('.cut__after', { autoAlpha: 0 });
  gsap.set(titleLines, { yPercent: 110 });
  gsap.set(katana, { '--kx': '-140vw' });

  const samurai = $<HTMLVideoElement>('.cut__samurai', section);
  let cut = false;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=230%',
      pin: true,
      scrub: 0.6,
      onUpdate: (self) => {
        const past = self.progress > 0.3;
        if (past && !cut) burst();
        cut = past;
      },
    },
    // o risco nasce exatamente atrás da ponta da lâmina
    onUpdate: () => {
      if (samurai) return;
      const s = stage.getBoundingClientRect();
      const tip = katana.getBoundingClientRect().right - s.left;
      const shown = clamp01(tip / s.width);
      slash.style.clipPath = `inset(0 ${((1 - shown) * 100).toFixed(2)}% 0 0)`;
    },
  });
  tl.to('.cut__hint', { autoAlpha: 0, duration: 0.06 }, 0.02)
    .to('.cut__words', { scale: 1.04, duration: 0.2, ease: 'power1.in' }, 0)
    .to(katana, { '--kx': '140vw', duration: 0.26, ease: 'power2.in' }, 0.1)
    .fromTo('.cut__flash', { opacity: 0 }, { opacity: 1, duration: 0.025 }, 0.3)
    .to('.cut__flash', { opacity: 0, duration: 0.12, ease: 'power2.out' }, 0.325)
    .to('.cut__half--top', { xPercent: mirrored ? 4 : -4, yPercent: -16, rotation: mirrored ? 2.5 : -2.5, duration: 0.3, ease: 'power2.out' }, 0.31)
    .to('.cut__half--bottom', { xPercent: mirrored ? -4 : 4, yPercent: 16, rotation: mirrored ? -2.5 : 2.5, duration: 0.3, ease: 'power2.out' }, 0.31)
    .to('.cut__half', { autoAlpha: 0, duration: 0.18 }, 0.45)
    .to('.cut__slash', { autoAlpha: 0, duration: 0.15 }, 0.5)
    .to('.cut__after', { autoAlpha: 1, duration: 0.05 }, 0.56)
    .from('.cut__kanji', { scale: 1.6, autoAlpha: 0, filter: 'blur(10px)', duration: 0.16, ease: 'power3.out' }, 0.56)
    .to(titleLines, { yPercent: 0, stagger: 0.05, duration: 0.14, ease: 'power3.out' }, 0.62)
    .from('.cut__lead', { autoAlpha: 0, y: 24, duration: 0.12, ease: 'power2.out' }, 0.74)
    .to({}, { duration: 0.14 }, 0.86);

  // com o vídeo do samurai: o golpe do vídeo (data-cut-at) cai exatamente no instante do corte (0.3)
  if (samurai) {
    const cutAt = Number(samurai.dataset.cutAt ?? 0.55);
    // a lâmina desce da direita para a esquerda: o risco nasce do lado do samurai
    tl.fromTo(slash, { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.04, ease: 'power2.in' }, 0.265);
    scrubVideo(samurai, {
      trigger: section,
      start: 'top top',
      end: '+=230%',
      map: (p) => (p < 0.3 ? (p / 0.3) * cutAt : cutAt + clamp01((p - 0.3) / 0.35) * (1 - cutAt)),
    });

    // tela em pé sem versão vertical: a "câmera" percorre o vídeo 16:9 acompanhando a ação
    // (começa no samurai, desliza para a lâmina no golpe e volta um pouco no fim)
    if (!samurai.hasAttribute('data-has-tall')) {
      const ease = (t: number) => t * t * (3 - 2 * t);
      const pan = () => {
        if (W > H) {
          samurai.style.objectPosition = '';
          return;
        }
        const d = samurai.duration || 1;
        const v = clamp01(samurai.currentTime / d);
        // centro da janela (fração da largura do vídeo): samurai → lâmina no golpe → meio-termo no fim
        const c = v < cutAt ? 0.74 - 0.1 * ease(clamp01(v / cutAt)) : 0.64 + 0.03 * ease(clamp01((v - cutAt) / (1 - cutAt)));
        const vw = samurai.clientWidth || W;
        const vh = samurai.clientHeight || H;
        const f = Math.min(1, vw / (vh * (16 / 9))); // fração da largura do vídeo que cabe na tela
        const pos = clamp01((c - f / 2) / Math.max(0.001, 1 - f));
        samurai.style.objectPosition = `${(pos * 100).toFixed(2)}% 50%`;
      };
      samurai.addEventListener('seeked', pan);
      samurai.addEventListener('loadeddata', pan);
      ScrollTrigger.addEventListener('refresh', pan);
    }
  }
}

/* ------------------------------------------------------------ assinatura cortada */
function initSignature() {
  const sign = $('.sign');
  if (!sign) return;
  gsap.timeline({ scrollTrigger: { trigger: sign, start: 'top 88%' } })
    .to('.sign__slash', { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power3.in' })
    .to('.sign__half--top', { xPercent: -0.6, yPercent: -4, duration: 1.2, ease: 'power4.out' }, '>-0.02')
    .to('.sign__half--bottom', { xPercent: 0.6, yPercent: 4, duration: 1.2, ease: 'power4.out' }, '<');
}

/* ------------------------------------------------------------ tema claro / escuro */
function initTheme() {
  const btn = $('[data-theme-toggle]');
  const meta = $('meta[name="theme-color"]');
  const apply = (theme: 'light' | 'dark') => {
    root.dataset.theme = theme;
    meta?.setAttribute('content', theme === 'light' ? '#f3eee4' : '#07080a');
    btn?.setAttribute('aria-label', theme === 'light' ? strings.theme.toDark : strings.theme.toLight);
    btn?.setAttribute('aria-pressed', String(theme === 'light'));
  };
  apply(root.dataset.theme === 'light' ? 'light' : 'dark');

  btn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('dt-theme', next);
    } catch {}
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || reduce) {
      root.classList.add('theme-switching');
      apply(next);
      setTimeout(() => root.classList.remove('theme-switching'), 700);
      return;
    }
    // a tinta se espalha a partir do botão
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(() => apply(next)).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 800, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  });
}

/* ------------------------------------------------------------ idiomas */
function initLang() {
  const box = $('[data-lang]');
  const btn = $('.lang__btn', box ?? document);
  const list = $('.lang__list', box ?? document);
  if (box && btn && list) {
    const set = (open: boolean) => {
      list.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      if (open) gsap.fromTo(list, { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' });
    };
    btn.addEventListener('click', () => set(Boolean(list.hidden)));
    document.addEventListener('click', (e) => {
      if (!box.contains(e.target as Node)) set(false);
    });
    addEventListener('keydown', (e) => {
      if (e.key === 'Escape') set(false);
    });
  }
  // ao trocar de idioma, volta para a mesma seção
  $$<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
    a.addEventListener('click', () => {
      const base = a.getAttribute('href')!.split('#')[0];
      a.href = currentSection ? `${base}#${currentSection}` : base;
    });
  });
}

/* ------------------------------------------------------------ 手紙 · carta (modal de e-mail) */
function initMail() {
  const dlg = $<HTMLDialogElement>('#mail');
  if (!dlg) return;
  const form = $<HTMLFormElement>('form', dlg)!;
  const status = $('.mail__status', dlg)!;
  const send = $<HTMLButtonElement>('.mail__send', dlg)!;
  const setStatus = (state: '' | 'ok' | 'error', text: string) => {
    status.dataset.state = state;
    status.textContent = text;
  };

  const open = () => {
    closeMenu();
    setStatus('', '');
    dlg.showModal();
    lenis?.stop();
  };
  document.addEventListener('click', (e) => {
    if ((e.target as Element).closest('[data-mail-open]')) {
      e.preventDefault();
      open();
    }
  });
  $$('[data-mail-close]', dlg).forEach((b) => b.addEventListener('click', () => dlg.close()));
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close(); // clique fora do cartão
  });
  dlg.addEventListener('close', () => lenis?.start());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
    let bad = false;
    for (const n of ['name', 'email', 'message']) {
      const el = field(n);
      const ok = el.value.trim() !== '' && el.checkValidity();
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !bad) el.focus();
      if (!ok) bad = true;
    }
    if (bad) return setStatus('error', strings.mail.required);
    if ((field('botcheck') as HTMLInputElement).checked) return;

    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const subject = String(data.get('subject') ?? '');
    const message = String(data.get('message')).trim();
    const key = dlg.dataset.key;

    // sem chave do Web3Forms: abre o app de e-mail já preenchido
    if (!key) {
      location.href = `mailto:${dlg.dataset.to}?subject=${encodeURIComponent(`${subject} · ${name}`)}&body=${encodeURIComponent(`${message}\n\n${name} · ${email}`)}`;
      return;
    }

    send.disabled = true;
    setStatus('', strings.mail.sending);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: key, subject: `Portfólio · ${subject}`, from_name: name, name, email, message, idioma: intl }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error('send failed');
      setStatus('ok', strings.mail.ok);
      form.reset();
    } catch {
      setStatus('error', strings.mail.error);
    } finally {
      send.disabled = false;
    }
  });
}

/* ------------------------------------------------------------ início */
async function boot() {
  if (reduce) {
    root.classList.add('no-motion');
    initTheme();
    initLang();
    initMail();
    await runPreloader();
    initPointerFx();
    initNav();
    return;
  }

  initLenis();
  lenis?.stop();
  heroIntroSetup();

  const mm = gsap.matchMedia();
  const preloader = runPreloader();
  // as seções são montadas em etapas curtas, na ordem da página (os pins dependem dessa ordem)
  const steps = [
    initTheme,
    initLang,
    initMail,
    initHero,
    initText,
    initGates,
    initCut,
    () => initImpact(mm),
    () => initMethod(mm),
    initJourney,
    () => initProjects(mm),
    initStack,
    initContact,
    initSignature,
    initBrush,
    initNav,
    initNightNav,
    initCursor,
    initPointerFx,
  ];
  for (const step of steps) {
    step();
    await yieldToMain();
  }

  await Promise.all([preloader, document.fonts.ready]);
  lenis?.start();
  heroIntroPlay();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  const idle = (globalThis as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  (idle ?? ((cb: () => void) => setTimeout(cb, 300)))(() => afterReady.forEach((fn) => fn()), { timeout: 1500 });
  // chegou por um link com #seção (ex.: troca de idioma): pula direto para ela
  if (location.hash.length > 1) {
    const target = $(location.hash);
    if (target) lenis?.scrollTo(target, { immediate: true, force: true });
  }
}

boot();
