import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmTableImports } from '@spartan-ng/helm/table';
import { CatalogoStore } from '../../../application/state/catalogo-store';
import { SessaoStore } from '../../../application/state/sessao-store';
import { ManterUnidadeExecutanteUseCase } from '../../../application/use-cases';
import { NivelUnidade, ROTULOS_NIVEL_UNIDADE, UnidadeExecutante } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';
import { EstadoVazio } from '../../components/estado-vazio';
import { CLASSE_SELECT } from '../../components/estilos';
import { SituacaoBadge } from '../../components/situacao-badge';

/** UC04 — Manter unidades executantes. */
@Component({
  selector: 'app-unidades-executantes-page',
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
  templateUrl: './unidades-executantes-page.html',
})
export class UnidadesExecutantesPage implements OnInit {
  private readonly manter = inject(ManterUnidadeExecutanteUseCase);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly catalogo = inject(CatalogoStore);
  protected readonly podeEditar = inject(SessaoStore).ehAdministrador;

  protected readonly classeSelect = CLASSE_SELECT;
  protected readonly rotulosNivel = ROTULOS_NIVEL_UNIDADE;
  protected readonly registros = signal<UnidadeExecutante[]>([]);
  protected readonly dialogoAberto = signal(false);
  protected readonly editandoId = signal<number | null>(null);

  protected readonly filtro = this.fb.group({ busca: '', geresId: '', situacao: 'ativos' });
  protected readonly form = this.fb.group({
    cnes: ['', [Validators.required, Validators.pattern(/^\d{7}$/)]],
    nome: ['', [Validators.required, Validators.maxLength(150)]],
    municipio: ['', [Validators.required, Validators.maxLength(100)]],
    nivel: ['REGIONAL' as NivelUnidade, Validators.required],
    geresId: [0, [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {
    this.pesquisar();
  }

  protected pesquisar(): void {
    const { busca, geresId, situacao } = this.filtro.getRawValue();
    this.manter
      .listar({
        busca: busca || undefined,
        geresId: geresId ? Number(geresId) : undefined,
        ativo: situacao === 'todos' ? undefined : situacao === 'ativos',
      })
      .subscribe((unidades) => this.registros.set(unidades));
  }

  protected novo(): void {
    this.editandoId.set(null);
    this.form.reset({ cnes: '', nome: '', municipio: '', nivel: 'REGIONAL', geresId: 0 });
    this.dialogoAberto.set(true);
  }

  protected editar(unidade: UnidadeExecutante): void {
    this.editandoId.set(unidade.id);
    this.form.reset({
      cnes: unidade.cnes,
      nome: unidade.nome,
      municipio: unidade.municipio,
      nivel: unidade.nivel,
      geresId: unidade.geresId,
    });
    this.dialogoAberto.set(true);
  }

  protected salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const dados = this.form.getRawValue();
    this.manter
      .salvar(this.editandoId(), { ...dados, geresId: Number(dados.geresId) })
      .subscribe(() => {
        toast.success('Unidade executante salva.');
        this.dialogoAberto.set(false);
        this.pesquisar();
      });
  }

  protected alternarSituacao(unidade: UnidadeExecutante): void {
    this.manter.alternarSituacao(unidade.id, unidade.ativo).subscribe(() => {
      toast.success(unidade.ativo ? 'Unidade inativada.' : 'Unidade reativada.');
      this.pesquisar();
    });
  }
}
