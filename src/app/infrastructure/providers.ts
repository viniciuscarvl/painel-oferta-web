import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import {
  AuthRepository,
  GeresRepository,
  ItemAgendamentoRepository,
  MovimentoFilaRepository,
  OfertaRepository,
  PainelRepository,
  ParametrosRepository,
  SessaoStorage,
  UnidadeExecutanteRepository,
} from '../domain/repositories';
import { AuthHttpRepository } from './http/auth-http-repository';
import { authInterceptor } from './http/auth.interceptor';
import {
  GeresHttpRepository,
  ItemAgendamentoHttpRepository,
  UnidadeExecutanteHttpRepository,
} from './http/cadastros-http-repositories';
import { erroInterceptor } from './http/erro.interceptor';
import { MovimentoFilaHttpRepository } from './http/movimento-fila-http-repository';
import { OfertaHttpRepository } from './http/oferta-http-repository';
import { PainelHttpRepository } from './http/painel-http-repository';
import { ParametrosHttpRepository } from './http/parametros-http-repository';
import { LocalStorageSessao } from './storage/local-storage-sessao';

/** Liga as abstrações do domínio às implementações de infraestrutura. */
export function provideInfraestrutura(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideHttpClient(withFetch(), withInterceptors([authInterceptor, erroInterceptor])),
    { provide: SessaoStorage, useClass: LocalStorageSessao },
    { provide: AuthRepository, useClass: AuthHttpRepository },
    { provide: ItemAgendamentoRepository, useClass: ItemAgendamentoHttpRepository },
    { provide: GeresRepository, useClass: GeresHttpRepository },
    { provide: UnidadeExecutanteRepository, useClass: UnidadeExecutanteHttpRepository },
    { provide: OfertaRepository, useClass: OfertaHttpRepository },
    { provide: MovimentoFilaRepository, useClass: MovimentoFilaHttpRepository },
    { provide: PainelRepository, useClass: PainelHttpRepository },
    { provide: ParametrosRepository, useClass: ParametrosHttpRepository },
  ]);
}
