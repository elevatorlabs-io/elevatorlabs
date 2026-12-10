import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { config } from './app/app.config.server';
import { App } from './app/app';

/** Entrada del prerender (solo en el build): genera el HTML de cada ruta. */
const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);
export default bootstrap;
