import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página 404 (se prerenderiza como 404.html). */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero page-hero" aria-labelledby="hero-title">
      <div class="container">
        <h1 id="hero-title">Esta página <span class="accent">no existe</span></h1>
        <p class="hero-lead">La dirección que buscas no está disponible o cambió de lugar. Vuelve al inicio o escríbenos y te ayudamos.</p>
        <div class="hero-ctas">
          <a routerLink="/" class="btn btn-primary">Ir al inicio</a>
          <a routerLink="/" fragment="contacto" class="btn btn-secondary">Contacto</a>
        </div>
      </div>
    </section>
  `,
})
export class NotFound {}
