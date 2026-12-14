import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DiagnosticoAssistencial } from '../../domain/models';
import { DIAGNOSTICOS } from '../../domain/rules';

@Component({
  selector: 'app-diagnostico-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="inline-flex rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap"
      [class]="meta().classes"
      [title]="meta().explicacao"
    >
      {{ meta().rotulo }}
    </span>
  `,
})
export class DiagnosticoBadge {
  readonly valor = input.required<DiagnosticoAssistencial>();
  protected readonly meta = computed(() => DIAGNOSTICOS[this.valor()]);
}
