import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toast } from '@spartan-ng/brain/sonner';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { SessaoStore } from '../../../application/state/sessao-store';
import { ConfigurarParametrosUseCase } from '../../../application/use-cases';
import { ParametrosPainel } from '../../../domain/models';
import { CabecalhoPagina } from '../../components/cabecalho-pagina';

/** UC11 — Parâmetros usados no cálculo do score, da classificação e do diagnóstico. */
@Component({
  selector: 'app-parametros-page',
  imports: [
    ReactiveFormsModule,
    HlmButtonImports,
    HlmCardImports,
    HlmInputImports,
    HlmLabelImports,
    CabecalhoPagina,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './parametros-page.html',
})
export class ParametrosPage implements OnInit {
  private readonly useCase = inject(ConfigurarParametrosUseCase);
  protected readonly podeEditar = inject(SessaoStore).ehAdministrador;

  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly form = this.fb.group({
    ocupacaoMinima: [0, [Validators.required, Validators.min(0), Validators.max(1)]],
    coberturaMaximaEquilibrio: [0, [Validators.required, Validators.min(0)]],
    coberturaMinimaRiscoVazio: [0, [Validators.required, Validators.min(0)]],
    pesoInsuficienciaOferta: [0, [Validators.required, Validators.min(0)]],
    limiteVerde: [0, [Validators.required, Validators.min(0)]],
    limiteAmarelo: [0, [Validators.required, Validators.min(0)]],
    limiteLaranja: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit(): void {
    if (!this.podeEditar()) {
      this.form.disable();
    }
    this.useCase.obter().subscribe((parametros) => this.form.reset(parametros));
  }

  protected faixasEmOrdem(): boolean {
    const { limiteVerde, limiteAmarelo, limiteLaranja } = this.form.getRawValue();
    return limiteVerde < limiteAmarelo && limiteAmarelo < limiteLaranja;
  }

  protected salvar(): void {
    if (this.form.invalid || !this.faixasEmOrdem()) {
      this.form.markAllAsTouched();
      return;
    }
    const valor = this.form.getRawValue();
    const parametros = Object.fromEntries(
      Object.entries(valor).map(([campo, numero]) => [campo, Number(numero)]),
    ) as unknown as ParametrosPainel;
    this.useCase.salvar(parametros).subscribe((salvos) => {
      this.form.reset(salvos);
      toast.success('Parâmetros salvos. O painel já usa os novos valores.');
    });
  }
}
