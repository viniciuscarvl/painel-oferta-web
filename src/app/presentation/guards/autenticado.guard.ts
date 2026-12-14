import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessaoStore } from '../../application/state/sessao-store';

export const autenticadoGuard: CanActivateFn = () => {
  const sessao = inject(SessaoStore);
  return sessao.autenticado() || inject(Router).createUrlTree(['/login']);
};
