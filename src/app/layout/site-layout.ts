import { ChangeDetectionStrategy, Component, DestroyRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SiteEffects } from '../core/site-effects';

/** Cabecera, cargador y pie comunes a la portada y a las páginas de servicio. */
@Component({
  selector: 'app-site-layout',
  imports: [RouterLink, RouterOutlet],
  providers: [SiteEffects],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-layout.html',
})
export class SiteLayout {
  private readonly fx = inject(SiteEffects);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => this.fx.initShell(), { injector: this.injector });
    inject(DestroyRef).onDestroy(() => this.fx.destroy());
  }

  /** Cada vez que cambia la página interna se vuelven a enlazar sus interacciones (reveal, FAQ, formulario…). */
  protected onActivate(): void {
    afterNextRender(() => this.fx.initPage(), { injector: this.injector });
  }

  protected onDeactivate(): void {
    this.fx.destroyPage();
  }
}
