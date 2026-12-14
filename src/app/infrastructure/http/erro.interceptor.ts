import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { toast } from '@spartan-ng/brain/sonner';
import { catchError, throwError } from 'rxjs';
import { CatalogoStore } from '../../application/state/catalogo-store';
import { SessaoStore } from '../../application/state/sessao-store';
import { mensagemDeErro } from './erro-api';

/**
 * Trata os erros da API num só lugar: 401 encerra a sessão e volta ao login; os demais viram
 * um aviso (toast) com a mensagem do backend. O erro segue adiante para a página reagir.
 */
export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  const sessao = inject(SessaoStore);
  const catalogo = inject(CatalogoStore);
  const router = inject(Router);
  const ehLogin = req.url.endsWith('/auth/login');

  return next(req).pipe(
    catchError((erro: unknown) => {
      if (erro instanceof HttpErrorResponse && erro.status === 401 && !ehLogin) {
        sessao.encerrar();
        catalogo.limpar();
        void router.navigate(['/login']);
      }
      toast.error(mensagemDeErro(erro));
      return throwError(() => erro);
    }),
  );
};
