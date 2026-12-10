import { RenderMode, type ServerRoute } from '@angular/ssr';

/** Todo el sitio se prerenderiza; `**` genera la página 404. */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
