import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página del servicio «cloud-devops-y-auditoria». */
@Component({
  selector: 'app-service-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cloud-devops-y-auditoria.html',
})
export class CloudDevopsYAuditoria {}
