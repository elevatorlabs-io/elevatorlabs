import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { setupLegalPage } from '../legal-page';

/** Documento legal: /enjambre/privacy-policy. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './enjambre-privacy-policy.html',
  styleUrl: './enjambre-privacy-policy.css',
})
export class EnjambrePrivacyPolicy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => setupLegalPage(this.host.nativeElement, '/enjambre/privacy-policy'), { injector: this.injector });
  }
}
