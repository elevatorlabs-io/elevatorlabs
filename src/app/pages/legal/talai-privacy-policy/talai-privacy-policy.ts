import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { setupLegalPage } from '../legal-page';

/** Documento legal: /talai/privacy-policy. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './talai-privacy-policy.html',
  styleUrl: './talai-privacy-policy.css',
})
export class TalaiPrivacyPolicy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => setupLegalPage(this.host.nativeElement, '/talai/privacy-policy'), { injector: this.injector });
  }
}
