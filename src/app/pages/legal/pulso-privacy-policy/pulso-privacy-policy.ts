import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { setupLegalPage } from '../legal-page';

/** Documento legal: /pulso/privacy-policy. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './pulso-privacy-policy.html',
  styleUrl: './pulso-privacy-policy.css',
})
export class PulsoPrivacyPolicy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => setupLegalPage(this.host.nativeElement, '/pulso/privacy-policy'), { injector: this.injector });
  }
}
