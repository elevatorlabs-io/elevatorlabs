import type { Routes } from '@angular/router';
import { SiteLayout } from './layout/site-layout';

/** Rutas del sitio. Las páginas legales no usan la cabecera ni el pie del sitio. */
export const routes: Routes = [
  // Las legales van antes: el `**` del layout captura cualquier ruta que no coincida antes.
  { path: 'terms-of-service', loadComponent: () => import('./pages/legal/terms-of-service/terms-of-service').then((m) => m.TermsOfService) },
  { path: 'pulso/privacy-policy', loadComponent: () => import('./pages/legal/pulso-privacy-policy/pulso-privacy-policy').then((m) => m.PulsoPrivacyPolicy) },
  { path: 'pulso/terms-of-service', loadComponent: () => import('./pages/legal/pulso-terms-of-service/pulso-terms-of-service').then((m) => m.PulsoTermsOfService) },
  { path: 'talai/privacy-policy', loadComponent: () => import('./pages/legal/talai-privacy-policy/talai-privacy-policy').then((m) => m.TalaiPrivacyPolicy) },
  { path: 'talai/terms-of-service', loadComponent: () => import('./pages/legal/talai-terms-of-service/talai-terms-of-service').then((m) => m.TalaiTermsOfService) },
  { path: 'enjambre/privacy-policy', loadComponent: () => import('./pages/legal/enjambre-privacy-policy/enjambre-privacy-policy').then((m) => m.EnjambrePrivacyPolicy) },
  { path: 'enjambre/terms-of-service', loadComponent: () => import('./pages/legal/enjambre-terms-of-service/enjambre-terms-of-service').then((m) => m.EnjambreTermsOfService) },
  {
    path: '',
    component: SiteLayout,
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
      { path: 'servicios/mejora-de-procesos', loadComponent: () => import('./pages/services/mejora-de-procesos').then((m) => m.MejoraDeProcesos) },
      { path: 'servicios/integraciones-e-inteligencia-artificial', loadComponent: () => import('./pages/services/integraciones-e-inteligencia-artificial').then((m) => m.IntegracionesEInteligenciaArtificial) },
      { path: 'servicios/desarrollo-de-software-a-medida', loadComponent: () => import('./pages/services/desarrollo-de-software-a-medida').then((m) => m.DesarrolloDeSoftwareAMedida) },
      { path: 'servicios/desarrollo-de-aplicaciones-moviles', loadComponent: () => import('./pages/services/desarrollo-de-aplicaciones-moviles').then((m) => m.DesarrolloDeAplicacionesMoviles) },
      { path: 'servicios/desarrollo-saas', loadComponent: () => import('./pages/services/desarrollo-saas').then((m) => m.DesarrolloSaas) },
      { path: 'servicios/cloud-devops-y-auditoria', loadComponent: () => import('./pages/services/cloud-devops-y-auditoria').then((m) => m.CloudDevopsYAuditoria) },
      // `404` existe solo para que el prerenderizado genere 404.html; el resto de rutas desconocidas caen en `**`.
      { path: '404', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
      { path: '**', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
    ],
  },
];
