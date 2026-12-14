import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-estado-vazio',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="text-muted-foreground rounded-lg border border-dashed p-10 text-center text-sm">
      {{ mensagem() }}
    </div>
  `,
})
export class EstadoVazio {
  readonly mensagem = input('Nenhum registro encontrado.');
}
