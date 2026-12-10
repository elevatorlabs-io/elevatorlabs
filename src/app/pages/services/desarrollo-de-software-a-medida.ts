import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página del servicio «desarrollo-de-software-a-medida». */
@Component({
  selector: 'app-service-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './desarrollo-de-software-a-medida.html',
})
export class DesarrolloDeSoftwareAMedida {}
