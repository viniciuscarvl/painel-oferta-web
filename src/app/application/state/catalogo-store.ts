import { computed, inject, Injectable, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Geres, ItemAgendamento, UnidadeExecutante } from '../../domain/models';
import {
  GeresRepository,
  ItemAgendamentoRepository,
  UnidadeExecutanteRepository,
} from '../../domain/repositories';

/**
 * Mantém itens, Geres e unidades em memória. A API devolve apenas ids nas ofertas, filas e
 * remanejamentos; as páginas usam este store para mostrar os nomes.
 */
@Injectable({ providedIn: 'root' })
export class CatalogoStore {
  private readonly itensRepo = inject(ItemAgendamentoRepository);
  private readonly geresRepo = inject(GeresRepository);
  private readonly unidadesRepo = inject(UnidadeExecutanteRepository);

  readonly itens = signal<ItemAgendamento[]>([]);
  readonly geres = signal<Geres[]>([]);
  readonly unidades = signal<UnidadeExecutante[]>([]);
  readonly carregado = signal(false);

  readonly itensAtivos = computed(() => this.itens().filter((i) => i.ativo));
  readonly geresAtivas = computed(() => this.geres().filter((g) => g.ativo));
  readonly unidadesAtivas = computed(() => this.unidades().filter((u) => u.ativo));

  private readonly itensPorId = computed(() => new Map(this.itens().map((i) => [i.id, i])));
  private readonly geresPorId = computed(() => new Map(this.geres().map((g) => [g.id, g])));
  private readonly unidadesPorId = computed(() => new Map(this.unidades().map((u) => [u.id, u])));

  carregar(): void {
    forkJoin({
      itens: this.itensRepo.listar(),
      geres: this.geresRepo.listar(),
      unidades: this.unidadesRepo.listar(),
    }).subscribe(({ itens, geres, unidades }) => {
      this.itens.set(itens);
      this.geres.set(geres);
      this.unidades.set(unidades);
      this.carregado.set(true);
    });
  }

  garantirCarregado(): void {
    if (!this.carregado()) {
      this.carregar();
    }
  }

  limpar(): void {
    this.itens.set([]);
    this.geres.set([]);
    this.unidades.set([]);
    this.carregado.set(false);
  }

  nomeItem(id: number | null | undefined): string {
    const item = id == null ? undefined : this.itensPorId().get(id);
    return item ? `${item.codigo} · ${item.nome}` : '—';
  }

  nomeGeres(id: number | null | undefined): string {
    const geres = id == null ? undefined : this.geresPorId().get(id);
    return geres ? geres.nome : '—';
  }

  nomeUnidade(id: number | null | undefined): string {
    const unidade = id == null ? undefined : this.unidadesPorId().get(id);
    return unidade ? unidade.nome : '—';
  }
}
