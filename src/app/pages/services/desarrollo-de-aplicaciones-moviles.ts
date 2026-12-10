import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página del servicio «desarrollo-de-aplicaciones-moviles». */
@Component({
  selector: 'app-service-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './desarrollo-de-aplicaciones-moviles.html',
})
export class DesarrolloDeAplicacionesMoviles {}
