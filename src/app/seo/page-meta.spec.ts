import { describe, expect, it } from 'vitest';
import { PAGE_META } from './page-meta';
import { canonicalFor, normalizePath } from './seo.service';

describe('PAGE_META', () => {
  const entries = Object.entries(PAGE_META);

  it('cubre las 12 rutas del sitio', () => {
    expect(entries).toHaveLength(12);
  });

  it('cada ruta tiene título y descripción únicos', () => {
    expect(new Set(entries.map(([, m]) => m.title)).size).toBe(entries.length);
    expect(new Set(entries.map(([, m]) => m.description)).size).toBe(entries.length);
  });

  it('respeta los límites de longitud', () => {
    for (const [route, m] of entries) {
      expect(m.title.length, `título de ${route}`).toBeLessThanOrEqual(70);
      expect(m.description.length, `descripción de ${route}`).toBeLessThanOrEqual(165);
    }
  });
});

describe('canonicalFor', () => {
  it('la portada lleva barra y el resto no', () => {
    expect(canonicalFor('/')).toBe('https://elevatorlabs.io/');
    expect(canonicalFor('/servicios/desarrollo-saas')).toBe('https://elevatorlabs.io/servicios/desarrollo-saas');
  });

  it('ignora query, fragmento y barra final', () => {
    expect(normalizePath('/pulso/privacy-policy/?lang=en#datos')).toBe('/pulso/privacy-policy');
    expect(canonicalFor('/terms-of-service/')).toBe('https://elevatorlabs.io/terms-of-service');
  });
});
