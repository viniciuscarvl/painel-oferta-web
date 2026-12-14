import { Routes } from '@angular/router';
import { autenticadoGuard } from './presentation/guards/autenticado.guard';

export const routes: Routes = [
  {
    path: 'login',
    title: 'Entrar · Painel de Gestão de Oferta',
    loadComponent: () => import('./presentation/pages/login/login-page').then((m) => m.LoginPage),
  },
  {
    path: '',
    canActivate: [autenticadoGuard],
    loadComponent: () => import('./presentation/layout/shell-layout').then((m) => m.ShellLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'painel' },
      {
        path: 'painel',
        title: 'Painel · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/painel/painel-page').then((m) => m.PainelPage),
      },
      {
        path: 'painel/itens/:itemId',
        title: 'Detalhamento do item · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/detalhe-item/detalhe-item-page').then(
            (m) => m.DetalheItemPage,
          ),
      },
      {
        path: 'ofertas',
        title: 'Ofertas · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/ofertas/ofertas-page').then((m) => m.OfertasPage),
      },
      {
        path: 'ofertas/:id',
        title: 'Oferta · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/oferta-detalhe/oferta-detalhe-page').then(
            (m) => m.OfertaDetalhePage,
          ),
      },
      {
        path: 'fila',
        title: 'Fila de espera · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/movimentos-fila/movimentos-fila-page').then(
            (m) => m.MovimentosFilaPage,
          ),
      },
      {
        path: 'remanejamentos',
        title: 'Remanejamentos · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/remanejamentos/remanejamentos-page').then(
            (m) => m.RemanejamentosPage,
          ),
      },
      {
        path: 'itens',
        title: 'Itens de agendamento · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/itens-agendamento/itens-agendamento-page').then(
            (m) => m.ItensAgendamentoPage,
          ),
      },
      {
        path: 'geres',
        title: 'Geres · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/geres/geres-page').then((m) => m.GeresPage),
      },
      {
        path: 'unidades',
        title: 'Unidades executantes · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/unidades-executantes/unidades-executantes-page').then(
            (m) => m.UnidadesExecutantesPage,
          ),
      },
      {
        path: 'parametros',
        title: 'Parâmetros · Gestão de Oferta',
        loadComponent: () =>
          import('./presentation/pages/parametros/parametros-page').then((m) => m.ParametrosPage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
