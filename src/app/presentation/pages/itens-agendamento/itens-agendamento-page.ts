import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { SessaoStore } from '../../../application/state/sessao-store';
import { ManterItemAgendamentoUseCase } from '../../../application/use-cases';
import { ItemAgendamento, ROTULOS_TIPO_ITEM, TipoItem } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { EstadoVazio } from '../../components/estado-vazio';
import { CLASSE_SELECT } from '../../components/estilos';
import { SituacaoBadge } from '../../components/situacao-badge';

/** UC02 — Manter itens de agendamento. */
@Component({
  selector: 'app-itens-agendamento-page',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmDialogImports,
    HlmInputImports,
    HlmLabelImports,
    HlmTableImports,
    CabecalhoPagina,
    EstadoVazio,
    SituacaoBadge,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './itens-agendamento-page.html',
})
export class ItensAgendamentoPage implements OnInit {
  private readonly manter = inject(ManterItemAgendamentoUseCase);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly podeEditar = inject(SessaoStore).ehAdministrador;

  protected readonly classeSelect = CLASSE_SELECT;
  protected readonly rotulosTipo = ROTULOS_TIPO_ITEM;
  protected readonly itens = signal<ItemAgendamento[]>([]);
  protected readonly dialogoAberto = signal(false);
  protected readonly editandoId = signal<number | null>(null);

  protected readonly filtro = this.fb.group({ busca: '', situacao: 'ativos' });
  protected readonly form = this.fb.group({
    codigo: ['', [Validators.required, Validators.maxLength(20)]],
    nome: ['', [Validators.required, Validators.maxLength(150)]],
    tipo: ['CONSULTA' as TipoItem, Validators.required],
  });

  ngOnInit(): void {
    this.pesquisar();
  }

  protected pesquisar(): void {
    const { busca, situacao } = this.filtro.getRawValue();
    this.manter
      .listar({
        busca: busca || undefined,
        ativo: situacao === 'todos' ? undefined : situacao === 'ativos',
      })
      .subscribe((itens) => this.itens.set(itens));
  }

  protected novo(): void {
    this.editandoId.set(null);
    this.form.reset({ codigo: '', nome: '', tipo: 'CONSULTA' });
    this.dialogoAberto.set(true);
  }

  protected editar(item: ItemAgendamento): void {
    this.editandoId.set(item.id);
    this.form.reset({ codigo: item.codigo, nome: item.nome, tipo: item.tipo });
    this.dialogoAberto.set(true);
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.manter.salvar(this.editandoId(), this.form.getRawValue()).subscribe(() => {
      toast.success('Item de agendamento salvo.');
      this.dialogoAberto.set(false);
      this.pesquisar();
    });
  }

  protected alternarSituacao(item: ItemAgendamento): void {
    this.manter.alternarSituacao(item.id, item.ativo).subscribe(() => {
      toast.success(item.ativo ? 'Item inativado.' : 'Item reativado.');
      this.pesquisar();
    });
  }
}
