import { ChangeDetectionStrategy, Component, ElementRef, Injector, afterNextRender, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { setupLegalPage } from '../legal-page';

/** Documento legal: /enjambre/terms-of-service. */
@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './enjambre-terms-of-service.html',
  styleUrl: './enjambre-terms-of-service.css',
})
export class EnjambreTermsOfService {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  constructor() {
    afterNextRender(() => setupLegalPage(this.host.nativeElement, '/enjambre/terms-of-service'), { injector: this.injector });
  }
}
