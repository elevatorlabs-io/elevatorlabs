import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { setupLegalPage } from '../legal-page';

/** Documento legal: /talai/terms-of-service. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './talai-terms-of-service.html',
  styleUrl: './talai-terms-of-service.css',
})
export class TalaiTermsOfService {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => setupLegalPage(this.host.nativeElement, '/talai/terms-of-service'), { injector: this.injector });
  }
}
