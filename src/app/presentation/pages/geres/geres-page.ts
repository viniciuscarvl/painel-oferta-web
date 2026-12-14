import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { SessaoStore } from '../../../application/state/sessao-store';
import { ManterGeresUseCase } from '../../../application/use-cases';
import { Geres } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { EstadoVazio } from '../../components/estado-vazio';
import { CLASSE_SELECT } from '../../components/estilos';
import { SituacaoBadge } from '../../components/situacao-badge';

/** UC03 — Manter Geres. */
@Component({
  selector: 'app-geres-page',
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
  templateUrl: './geres-page.html',
})
export class GeresPage implements OnInit {
  private readonly manter = inject(ManterGeresUseCase);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly podeEditar = inject(SessaoStore).ehAdministrador;

  protected readonly classeSelect = CLASSE_SELECT;
  protected readonly registros = signal<Geres[]>([]);
  protected readonly dialogoAberto = signal(false);
  protected readonly editandoId = signal<number | null>(null);

  protected readonly filtro = this.fb.group({ busca: '', situacao: 'ativos' });
  protected readonly form = this.fb.group({
    numero: [1, [Validators.required, Validators.min(1), Validators.max(99)]],
    nome: ['', [Validators.required, Validators.maxLength(100)]],
    municipioSede: ['', [Validators.required, Validators.maxLength(100)]],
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
      .subscribe((itens) => this.registros.set(itens));
  }

  protected novo(): void {
    this.editandoId.set(null);
    this.form.reset({ numero: this.proximoNumero(), nome: '', municipioSede: '' });
    this.dialogoAberto.set(true);
  }

  protected editar(item: Geres): void {
    this.editandoId.set(item.id);
    this.form.reset({ numero: item.numero, nome: item.nome, municipioSede: item.municipioSede });
    this.dialogoAberto.set(true);
  }

  private proximoNumero(): number {
    return Math.min(99, Math.max(0, ...this.registros().map((g) => g.numero)) + 1);
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.manter.salvar(this.editandoId(), this.form.getRawValue()).subscribe(() => {
      toast.success('Geres salva.');
      this.dialogoAberto.set(false);
      this.pesquisar();
    });
  }

  protected alternarSituacao(item: Geres): void {
    this.manter.alternarSituacao(item.id, item.ativo).subscribe(() => {
      toast.success(item.ativo ? 'Geres inativada.' : 'Geres reativada.');
      this.pesquisar();
    });
  }
}
