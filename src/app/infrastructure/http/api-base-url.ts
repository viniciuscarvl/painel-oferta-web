import { InjectionToken } from '@angular/core';

/** Prefixo das chamadas à API. O nginx (ou o proxy do `ng serve`) encaminha `/api` ao backend. */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => '/api',
});
