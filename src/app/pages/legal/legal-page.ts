import { LEGAL_TITLES } from '../../seo/legal-titles';

const LANGS = ['es', 'en', 'pt', 'fr'];

function storedLang(): string | null {
  try {
    return localStorage.getItem('legal.lang');
  } catch {
    return null;
  }
}

/** Idioma inicial: `?lang=`, luego el guardado, luego el del navegador y, por último, español. */
function pickLang(): string {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && LANGS.includes(q)) return q;
  const s = storedLang();
  if (s && LANGS.includes(s)) return s;
  const n = (navigator.language || 'es').slice(0, 2).toLowerCase();
  return LANGS.includes(n) ? n : 'es';
}

/** Selector de idioma (es, en, pt, fr), índice responsive y foco al saltar a una sección. Solo se llama en el navegador. */
export function setupLegalPage(host: HTMLElement, route: string): void {
  const docs = host.querySelectorAll<HTMLElement>('.doc');
  const buttons = host.querySelectorAll<HTMLElement>('[data-set-lang]');
  const titles = LEGAL_TITLES[route] ?? {};

  const show = (lang: string, remember: boolean): void => {
    docs.forEach((d) => (d.hidden = d.getAttribute('data-lang') !== lang));
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang)));
    document.documentElement.lang = lang;
    if (titles[lang]) document.title = titles[lang];
    if (remember) {
      try {
        localStorage.setItem('legal.lang', lang);
      } catch {
        /* sin almacenamiento */
      }
      const u = new URL(location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    }
  };
  buttons.forEach((b) => b.addEventListener('click', () => show(b.getAttribute('data-set-lang') ?? 'es', true)));
  show(pickLang(), false);

  // Índice: cerrado en pantallas pequeñas (para llegar al texto sin desplazarse) y abierto en las grandes.
  const wide = matchMedia('(min-width: 960px)');
  const syncToc = (): void => host.querySelectorAll<HTMLDetailsElement>('details.toc').forEach((d) => (d.open = wide.matches));
  syncToc();
  wide.addEventListener('change', syncToc);

  // Al ir a una sección, el título recibe el foco (útil con lector de pantalla).
  host.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('aside a');
    if (!a || !a.hash) return;
    const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (el) setTimeout(() => el.focus({ preventScroll: true }), 0);
  });
}
