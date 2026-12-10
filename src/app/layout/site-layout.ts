import { ChangeDetectionStrategy, Component, DestroyRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import type { SiteEffects } from '../core/site-effects';

/** Cabecera y pie comunes a la portada y a las páginas de servicio. */
@Component({
  selector: 'app-site-layout',
  imports: [RouterLink, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-layout.html',
})
export class SiteLayout {
  private readonly injector = inject(Injector);
  private destroyed = false;
  // Las interacciones (formulario, FAQ, scroll…) viven en un chunk aparte: no pesan en el JS inicial.
  private fx?: Promise<SiteEffects>;

  constructor() {
    afterNextRender(
      () => {
        void this.load().then((fx) => (this.destroyed ? fx.destroy() : fx.initShell()));
      },
      { injector: this.injector },
    );
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      void this.fx?.then((fx) => fx.destroy());
    });
  }

  /** Cada vez que cambia la página interna se vuelven a enlazar sus interacciones (reveal, FAQ, formulario…). */
  protected onActivate(): void {
    afterNextRender(() => void this.load().then((fx) => fx.initPage()), { injector: this.injector });
  }

  private load(): Promise<SiteEffects> {
    return (this.fx ??= import('../core/site-effects').then((m) => new m.SiteEffects()));
  }

  protected onDeactivate(): void {
    void this.fx?.then((fx) => fx.destroyPage());
  }
}
