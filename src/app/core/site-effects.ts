import { Injectable } from '@angular/core';

const REDUCED = '(prefers-reduced-motion: reduce)';

/**
 * Interacciones del sitio (solo navegador): tema, cabecera, menú, aparición al hacer scroll, parallax, formulario y FAQ.
 * `initShell` enlaza lo que vive en la cabecera y el pie (una vez); `initPage` lo de cada página y se repite al navegar.
 * El tema inicial lo aplica un script en línea del <head> para evitar parpadeos.
 */
@Injectable()
export class SiteEffects {
  private readonly shell = new AbortController();
  private page = new AbortController();
  private observers: IntersectionObserver[] = [];

  initShell(): void {
    const root = document.documentElement;
    const { signal } = this.shell;

    // Tema claro / oscuro: alterna y recuerda la elección
    const themeBtn = document.getElementById('themeToggle');
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]:not([media])');
    const isDark = (): boolean => (root.dataset['theme'] ? root.dataset['theme'] === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
    const syncThemeUi = (): void => {
      const dark = isDark();
      themeBtn?.setAttribute('aria-label', dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      if (metaTheme && metaTheme.content === '#ffffff') metaTheme.dataset['light'] = '1';
      if (metaTheme && metaTheme.dataset['light']) metaTheme.content = dark ? '#050607' : '#ffffff';
    };
    const applyTheme = (next: string): void => {
      root.dataset['theme'] = next;
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* sin almacenamiento */
      }
      syncThemeUi();
    };
    themeBtn?.addEventListener(
      'click',
      () => {
        const next = isDark() ? 'light' : 'dark';
        const reduced = matchMedia(REDUCED).matches;
        // Sin View Transitions: fundido suave de colores
        if (!document.startViewTransition || reduced) {
          if (!reduced) {
            root.classList.add('theme-fade');
            setTimeout(() => root.classList.remove('theme-fade'), 450);
          }
          applyTheme(next);
          return;
        }
        // Con View Transitions: «puertas de ascensor». El nuevo tema se abre desde el centro hacia los lados
        // mientras el anterior retrocede y se oscurece.
        const transition = document.startViewTransition(() => applyTheme(next));
        void transition.ready.then(() => {
          const timing = { duration: 800, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' };
          root.animate({ clipPath: ['inset(0 50% 0 50%)', 'inset(0 0% 0 0%)'] }, { ...timing, pseudoElement: '::view-transition-new(root)' });
          root.animate(
            { transform: ['scale(1)', 'scale(0.94)'], filter: ['brightness(1)', 'brightness(0.55)'] },
            { ...timing, pseudoElement: '::view-transition-old(root)' },
          );
        });
      },
      { signal },
    );
    syncThemeUi();

    // Cabecera con borde al hacer scroll
    const header = document.querySelector('.site-header');
    const onScroll = (): void => void header?.classList.toggle('is-scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true, signal });
    onScroll();

    // Menú móvil
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    if (toggle && menu) {
      const setOpen = (open: boolean): void => {
        menu.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      };
      toggle.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')), { signal });
      menu.addEventListener('click', (e) => (e.target as Element).closest('a') && setOpen(false), { signal });
      addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false), { signal });
    }

    // Año del pie
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initPage(): void {
    this.destroyPage();
    this.page = new AbortController();
    const { signal } = this.page;

    // Enlace activo de la navegación según la sección visible (solo la portada tiene esas secciones)
    const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.nav a[href*="#"]')];
    if (navLinks.length && 'IntersectionObserver' in window) {
      const byId = new Map(navLinks.map((a) => [a.hash.slice(1), a]));
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((a) => a.removeAttribute('aria-current'));
            byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
          });
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      byId.forEach((_, id) => {
        const el = document.getElementById(id);
        if (el) spy.observe(el);
      });
      this.observers.push(spy);
    }

    // Aparición suave al entrar en pantalla
    const revealables = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if ('IntersectionObserver' in window && !matchMedia(REDUCED).matches) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      this.observers.push(io);
      revealables.forEach((el) => {
        // Escalonado: los hermanos que aparecen juntos (tarjetas, filas) entran uno tras otro.
        const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal')) : [];
        if (siblings.length > 1) el.style.setProperty('--reveal-delay', `${(siblings.indexOf(el) % 6) * 80}ms`);
        io.observe(el);
      });

      // Parallax suave del tablero del hero
      const stage = document.querySelector<HTMLElement>('.hero .stage');
      stage?.setAttribute('data-parallax', '');
      let ticking = false;
      const frame = (): void => {
        ticking = false;
        if (stage && scrollY < innerHeight * 1.2) stage.style.translate = `0 ${Math.round(scrollY * -0.08)}px`;
      };
      addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(frame);
          }
        },
        { passive: true, signal },
      );
      frame();
    } else {
      revealables.forEach((el) => el.classList.add('is-visible'));
    }

    this.initForm(signal);
    this.initFaq(signal);
    this.initCarousel(signal);
  }

  /** Formulario de contacto (FormSubmit, endpoint /ajax/ en el action). */
  private initForm(signal: AbortSignal): void {
    const form = document.getElementById('contactForm') as HTMLFormElement | null;
    if (!form) return;
    const ok = document.getElementById('formSuccess');
    const fail = document.getElementById('formError');
    const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const label = btn?.textContent ?? '';
    form.addEventListener(
      'submit',
      async (e) => {
        e.preventDefault();
        ok?.classList.remove('is-visible');
        fail?.classList.remove('is-visible');
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Enviando…';
        }
        try {
          const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
          const data = (await res.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
          if (!res.ok || !(data.success === true || data.success === 'true')) throw new Error(data.message || 'Error');
          ok?.classList.add('is-visible');
          form.reset();
        } catch {
          fail?.classList.add('is-visible');
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.textContent = label;
          }
        }
      },
      { signal },
    );
  }

  /** Preguntas frecuentes: un solo desplegable abierto a la vez, con animación de entrada y salida. */
  private initFaq(signal: AbortSignal): void {
    const calm = matchMedia(REDUCED).matches;
    const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const slide = (details: HTMLDetailsElement, open: boolean): void => {
      const body = details.querySelector<HTMLElement>(':scope > div');
      if (!body || calm) {
        details.open = open;
        return;
      }
      body.getAnimations().forEach((a) => a.cancel());
      const h = body.scrollHeight;
      if (open) {
        details.open = true;
        body.animate([{ height: '0px', opacity: 0, transform: 'translateY(-6px)' }, { height: `${h}px`, opacity: 1, transform: 'none' }], { duration: 320, easing: ease });
      } else {
        const anim = body.animate([{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 240, easing: ease });
        anim.onfinish = () => (details.open = false);
      }
    };
    document.querySelectorAll('.faq').forEach((faq) => {
      const items = [...faq.querySelectorAll<HTMLDetailsElement>(':scope > details')];
      items.forEach((d) => {
        const body = d.querySelector<HTMLElement>(':scope > div');
        if (body) body.style.overflow = 'hidden';
        d.querySelector(':scope > summary')?.addEventListener(
          'click',
          (e) => {
            e.preventDefault();
            const opening = !d.open;
            if (opening) items.forEach((o) => o !== d && o.open && slide(o, false));
            slide(d, opening);
          },
          { signal },
        );
      });
    });
  }

  /**
   * Carrusel de productos: desplazamiento nativo con scroll-snap y, encima, controles y avance automático.
   * El avance se detiene con el cursor o el foco dentro y con la pestaña oculta; tras usarlo a mano queda
   * en pausa hasta que se pida reanudarlo, y con movimiento reducido no existe.
   */
  private initCarousel(signal: AbortSignal): void {
    const root = document.querySelector<HTMLElement>('[data-carousel]');
    const track = root?.querySelector<HTMLElement>('.carousel-track');
    const controls = root?.querySelector<HTMLElement>('.carousel-controls');
    if (!root || !track || !controls) return;
    const slides = [...track.children] as HTMLElement[];
    const markers = [...controls.querySelectorAll<HTMLButtonElement>('[data-go]')];
    const toggle = controls.querySelector<HTMLButtonElement>('[data-toggle]');
    const status = root.querySelector<HTMLElement>('.carousel-status');
    const calm = matchMedia(REDUCED).matches;
    let index = 0;
    let target: number | null = null;
    let stopped = false;
    let hover = false;
    let focus = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const offset = (i: number): number => slides[i].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    const schedule = (): void => {
      clearTimeout(timer);
      if (calm || stopped || hover || focus || document.hidden) return;
      timer = setTimeout(() => {
        go((index + 1) % slides.length);
        schedule();
      }, 7000);
    };
    const setStopped = (value: boolean): void => {
      stopped = value;
      toggle?.toggleAttribute('data-paused', value);
      toggle?.setAttribute('aria-label', value ? 'Reanudar el avance automático' : 'Pausar el avance automático');
      schedule();
    };
    const show = (i: number): void => {
      index = i;
      slides.forEach((slide, n) => (slide.inert = n !== i));
      markers.forEach((m, n) => (n === i ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current')));
    };
    const go = (i: number): void => {
      target = i;
      show(i);
      track.scrollTo({ left: offset(i), behavior: calm ? 'auto' : 'smooth' });
    };
    const manual = (i: number): void => {
      setStopped(true);
      if (status) status.textContent = `${markers[i].textContent}, ${i + 1} de ${slides.length}`;
    };

    root.classList.add('is-ready');
    controls.hidden = false;
    if (toggle) toggle.hidden = calm;
    track.scrollLeft = 0;
    show(0);

    controls.addEventListener(
      'click',
      (e) => {
        const button = (e.target as Element).closest('button');
        if (!button) return;
        if (button === toggle) {
          setStopped(!stopped);
          return;
        }
        const i = button.dataset['go'] !== undefined ? Number(button.dataset['go']) : (index + Number(button.dataset['step']) + slides.length) % slides.length;
        go(i);
        manual(i);
      },
      { signal },
    );
    // Un desplazamiento que no pidió el carrusel es del visitante (dedo, rueda o teclado)
    track.addEventListener(
      'scroll',
      () => {
        if (target !== null) {
          if (Math.abs(track.scrollLeft - offset(target)) < 2) target = null;
          return;
        }
        const nearest = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / offset(1))));
        if (nearest === index) return;
        show(nearest);
        manual(nearest);
      },
      { passive: true, signal },
    );
    for (const type of ['pointerdown', 'touchstart']) {
      track.addEventListener(type, () => (target = null), { passive: true, signal });
    }
    // La rueda vertical desplaza la página, no el carrusel
    track.addEventListener('wheel', (e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && (target = null), { passive: true, signal });
    track.addEventListener('scrollend', () => (target = null), { signal });

    root.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && ((hover = true), schedule()), { signal });
    root.addEventListener('pointerleave', () => ((hover = false), schedule()), { signal });
    root.addEventListener('focusin', () => ((focus = true), schedule()), { signal });
    root.addEventListener(
      'focusout',
      (e) => {
        focus = root.contains(e.relatedTarget as Node | null);
        schedule();
      },
      { signal },
    );
    document.addEventListener('visibilitychange', schedule, { signal });
    signal.addEventListener('abort', () => clearTimeout(timer));
    schedule();
  }

  destroyPage(): void {
    this.page.abort();
    this.observers.forEach((o) => o.disconnect());
    this.observers = [];
    document.querySelectorAll('.nav a[aria-current]').forEach((a) => a.removeAttribute('aria-current'));
  }

  destroy(): void {
    this.destroyPage();
    this.shell.abort();
  }
}
