import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { InMemoryWebApiModule } from 'angular-in-memory-web-api';
import { BooksData } from './data/books-data';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient(),  // スタンドアロン方式ではapp.config.tsのprovidersでインポートする
    importProvidersFrom(InMemoryWebApiModule.forRoot(BooksData, { delay: 500 })), // スタンドアロン方式
  ]
};
