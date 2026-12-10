import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página del servicio «integraciones-e-inteligencia-artificial». */
@Component({
  selector: 'app-service-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './integraciones-e-inteligencia-artificial.html',
})
export class IntegracionesEInteligenciaArtificial {}
