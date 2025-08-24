import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, Router, withComponentInputBinding, withNavigationErrorHandler } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { baseInterceptor } from './core/interceptors/base.interceptor';
import { appInitializer } from './core/utils/initializer.util';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding(), withNavigationErrorHandler((_error: unknown) => {
      const router = inject(Router);

      console.error('Navigation error occurred:')
      router.navigate(['']);
    })),
    provideHttpClient(withInterceptors([baseInterceptor])),
    provideAppInitializer(appInitializer)
  ]
};
