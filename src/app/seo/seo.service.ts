import { DOCUMENT } from '@angular/common';
import { Injectable, PLATFORM_ID, PendingTasks, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import type { PageMeta } from './page-meta';

export const SITE_URL = 'https://elevatorlabs.io';
export const OG_IMAGE = `${SITE_URL}/assets/images/og/elevator-labs.png`;
const DEFAULT_THEME_COLOR = '#ffffff';

/** Metadatos de la página 404 (no se indexa ni entra al sitemap). */
export const NOT_FOUND_META: PageMeta = {
  title: 'Página no encontrada · Elevator Labs',
  description: 'La página que buscas no existe o cambió de dirección. Vuelve al inicio de Elevator Labs para encontrar lo que necesitas.',
  ogAlt: 'Elevator Labs',
  priority: '0',
  jsonLd: null,
};

/** URL absoluta y canónica de una ruta: sin barra final salvo la portada. */
export function canonicalFor(path: string): string {
  const clean = normalizePath(path);
  return clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
}

/** Quita query, fragmento y barra final. */
export function normalizePath(url: string): string {
  const clean = url.split(/[?#]/)[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

/** Escribe title, description, canonical, Open Graph, Twitter y JSON-LD de la ruta activa (también durante el prerender). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  private readonly pending = inject(PendingTasks);
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private first = true;

  start(): void {
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe((e) => {
      // En el navegador, la primera carga ya trae el <head> escrito por el prerenderizado: no hace falta descargar los metadatos.
      if (this.browser && this.first) {
        this.first = false;
        return;
      }
      this.first = false;
      const done = this.pending.add();
      // Los metadatos van en un chunk aparte: solo se descargan al navegar dentro del sitio.
      void import('./page-meta')
        .then((m) => this.apply(e.urlAfterRedirects, m.PAGE_META))
        .finally(done);
    });
  }

  apply(url: string, table: Record<string, PageMeta>): void {
    const path = normalizePath(url);
    const found = table[path];
    const page = found ?? NOT_FOUND_META;
    const canonical = canonicalFor(path);
    const known = found !== undefined;

    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ name: 'robots', content: known ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, follow' });
    this.meta.updateTag({ name: 'author', content: 'Elevator Labs' });
    this.meta.updateTag({ name: 'theme-color', content: page.themeColor ?? DEFAULT_THEME_COLOR });

    const og: Record<string, string> = {
      'og:type': 'website',
      'og:site_name': 'Elevator Labs',
      'og:locale': 'es_CO',
      'og:title': page.title,
      'og:description': page.description,
      'og:url': canonical,
      'og:image': OG_IMAGE,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': page.ogAlt,
    };
    for (const [property, content] of Object.entries(og)) this.meta.updateTag({ property, content });
    const twitter: Record<string, string> = {
      'twitter:card': 'summary_large_image',
      'twitter:title': page.title,
      'twitter:description': page.description,
      'twitter:image': OG_IMAGE,
      'twitter:image:alt': page.ogAlt,
    };
    for (const [name, content] of Object.entries(twitter)) this.meta.updateTag({ name, content });

    this.setLink('canonical', canonical);
    this.setLink('alternate', canonical, 'es');
    this.setLink('alternate', canonical, 'x-default');
    this.setJsonLd(known ? page.jsonLd : null);
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
    let el = this.doc.head.querySelector<HTMLLinkElement>(sel);
    if (!el) {
      el = this.doc.createElement('link');
      el.setAttribute('rel', rel);
      if (hreflang) el.setAttribute('hreflang', hreflang);
      this.doc.head.appendChild(el);
    }
    el.setAttribute('href', href);
  }

  private setJsonLd(data: Record<string, unknown> | null): void {
    this.doc.head.querySelector('script[data-seo="json-ld"]')?.remove();
    if (!data) return;
    const el = this.doc.createElement('script');
    el.setAttribute('type', 'application/ld+json');
    el.setAttribute('data-seo', 'json-ld');
    el.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(el);
  }
}
