import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-situacao-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex rounded-full border px-2 py-0.5 text-xs font-medium"
      [class]="
        ativo()
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
          : 'border-slate-200 bg-slate-100 text-slate-500'
      "
    >
      {{ ativo() ? 'Ativo' : 'Inativo' }}
    </span>
  `,
})
export class SituacaoBadge {
  readonly ativo = input.required<boolean>();
}
