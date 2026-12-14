import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-cabecalho-pagina',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">{{ titulo() }}</h1>
        @if (descricao()) {
          <p class="text-muted-foreground mt-1 text-sm">{{ descricao() }}</p>
        }
      </div>
      <div class="flex flex-wrap items-center gap-2"><ng-content /></div>
    </header>
  `,
})
export class CabecalhoPagina {
  readonly titulo = input.required<string>();
  readonly descricao = input<string>();
}
