import { ChangeDetectionStrategy, Component, computed, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeftRight,
  lucideBuilding2,
  lucideCalendarRange,
  lucideClipboardList,
  lucideLayoutDashboard,
  lucideListOrdered,
  lucideLogOut,
  lucideMap,
  lucideSlidersHorizontal,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { AutenticarUsuarioUseCase } from '../../application/use-cases';
import { CatalogoStore } from '../../application/state/catalogo-store';
import { SessaoStore } from '../../application/state/sessao-store';
import { Perfil, ROTULOS_PERFIL } from '../../domain/models';

interface ItemMenu {
  rota: string;
  rotulo: string;
  icone: string;
  perfis?: Perfil[];
}

interface SecaoMenu {
  titulo: string;
  itens: ItemMenu[];
}

const MENU: SecaoMenu[] = [
  {
    titulo: 'Gestão',
    itens: [
      { rota: '/painel', rotulo: 'Painel de oferta', icone: 'lucideLayoutDashboard' },
      { rota: '/ofertas', rotulo: 'Ofertas de vagas', icone: 'lucideCalendarRange' },
      { rota: '/fila', rotulo: 'Movimentos da fila', icone: 'lucideListOrdered' },
      { rota: '/remanejamentos', rotulo: 'Remanejamentos', icone: 'lucideArrowLeftRight' },
    ],
  },
  {
    titulo: 'Cadastros',
    itens: [
      { rota: '/itens', rotulo: 'Itens de agendamento', icone: 'lucideClipboardList' },
      { rota: '/geres', rotulo: 'Geres', icone: 'lucideMap' },
      { rota: '/unidades', rotulo: 'Unidades executantes', icone: 'lucideBuilding2' },
      {
        rota: '/parametros',
        rotulo: 'Parâmetros do painel',
        icone: 'lucideSlidersHorizontal',
      },
    ],
  },
];

@Component({
  selector: 'app-shell-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIcon, HlmButtonImports],
  providers: [
    provideIcons({
      lucideArrowLeftRight,
      lucideBuilding2,
      lucideCalendarRange,
      lucideClipboardList,
      lucideLayoutDashboard,
      lucideListOrdered,
      lucideLogOut,
      lucideMap,
      lucideSlidersHorizontal,
    }),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-muted/40 flex min-h-dvh">
      <aside class="bg-sidebar sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r md:flex">
        <div class="border-b px-5 py-4">
          <p class="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Secretaria de Saúde
          </p>
          <p class="text-base leading-tight font-semibold">Gestão de Oferta Ambulatorial</p>
        </div>
        <nav class="flex-1 space-y-5 overflow-y-auto px-3 py-4" aria-label="Menu principal">
          @for (secao of menu(); track secao.titulo) {
            <div>
              <p class="text-muted-foreground mb-1 px-2 text-xs font-medium">{{ secao.titulo }}</p>
              @for (item of secao.itens; track item.rota) {
                <a
                  [routerLink]="item.rota"
                  routerLinkActive="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  class="hover:bg-sidebar-accent flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm"
                >
                  <ng-icon [name]="item.icone" class="text-muted-foreground" />
                  {{ item.rotulo }}
                </a>
              }
            </div>
          }
        </nav>
        <div class="border-t p-4">
          <p class="truncate text-sm font-medium">{{ usuario()?.nome }}</p>
          <p class="text-muted-foreground mb-3 text-xs">{{ rotuloPerfil() }}</p>
          <button hlmBtn variant="outline" size="sm" class="w-full" (click)="sair()">
            <ng-icon name="lucideLogOut" />
            Sair
          </button>
        </div>
      </aside>

      <div class="flex min-w-0 flex-1 flex-col">
        <header
          class="bg-background flex items-center justify-between border-b px-4 py-3 md:hidden"
        >
          <span class="font-semibold">Gestão de Oferta</span>
          <button hlmBtn variant="ghost" size="sm" (click)="sair()">Sair</button>
        </header>
        <nav class="bg-background flex gap-1 overflow-x-auto border-b px-2 py-2 md:hidden">
          @for (secao of menu(); track secao.titulo) {
            @for (item of secao.itens; track item.rota) {
              <a
                [routerLink]="item.rota"
                routerLinkActive="bg-muted font-medium"
                class="rounded-md px-2 py-1 text-xs whitespace-nowrap"
                >{{ item.rotulo }}</a
              >
            }
          }
        </nav>
        <main class="mx-auto w-full max-w-7xl flex-1 p-4 md:p-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class ShellLayout implements OnInit {
  private readonly sessao = inject(SessaoStore);
  private readonly catalogo = inject(CatalogoStore);
  private readonly autenticar = inject(AutenticarUsuarioUseCase);
  private readonly router = inject(Router);

  protected readonly usuario = this.sessao.usuario;
  protected readonly rotuloPerfil = computed(() => {
    const usuario = this.usuario();
    if (!usuario) {
      return '';
    }
    const geres = usuario.geresId ? ` · ${this.catalogo.nomeGeres(usuario.geresId)}` : '';
    return ROTULOS_PERFIL[usuario.perfil] + geres;
  });

  protected readonly menu = computed(() =>
    MENU.map((secao) => ({
      ...secao,
      itens: secao.itens.filter((item) => !item.perfis || this.sessao.possuiPerfil(...item.perfis)),
    })).filter((secao) => secao.itens.length > 0),
  );

  ngOnInit(): void {
    this.catalogo.garantirCarregado();
  }

  protected sair(): void {
    this.autenticar.sair();
    void this.router.navigate(['/login']);
  }
}
