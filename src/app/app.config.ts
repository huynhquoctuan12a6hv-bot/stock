import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { Stock } from './model/stock';
import { StockService } from './service/stock-service';

export const appConfig: ApplicationConfig = {
  providers: [ StockService,
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
  ]
};
