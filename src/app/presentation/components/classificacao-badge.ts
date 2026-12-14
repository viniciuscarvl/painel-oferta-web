import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Classificacao } from '../../domain/models';
import { CLASSIFICACOES } from '../../domain/rules';

@Component({
  selector: 'app-classificacao-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-semibold"
      [class]="meta().classes"
      [title]="meta().descricao"
    >
      <span class="size-2 rounded-full" [class]="meta().marcador"></span>
      {{ meta().rotulo }}
    </span>
  `,
})
export class ClassificacaoBadge {
  readonly valor = input.required<Classificacao>();
  protected readonly meta = computed(() => CLASSIFICACOES[this.valor()]);
}
