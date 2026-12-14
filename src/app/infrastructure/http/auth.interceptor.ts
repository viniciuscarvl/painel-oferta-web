import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { SessaoStore } from '../../application/state/sessao-store';

/** Anexa o token JWT às chamadas da API. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(SessaoStore).token();
  return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
};
