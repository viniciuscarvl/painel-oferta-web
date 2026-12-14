import { Observable, tap } from 'rxjs';
import { FiltroCadastro } from '../../domain/models';
import { CadastroRepository } from '../../domain/repositories';
import { CatalogoStore } from '../state/catalogo-store';

/**
 * Comportamento comum de UC02, UC03 e UC04: listar, incluir, alterar e ativar ou inativar,
 * recarregando o catálogo depois de cada escrita para que os nomes fiquem atualizados.
 */
export abstract class ManterCadastroUseCase<T, D, F extends FiltroCadastro = FiltroCadastro> {
  protected abstract readonly repositorio: CadastroRepository<T, D, F>;
  protected abstract readonly catalogo: CatalogoStore;

  listar(filtro?: F): Observable<T[]> {
    return this.repositorio.listar(filtro);
  }

  salvar(id: number | null, dados: D): Observable<T> {
    const operacao =
      id === null ? this.repositorio.incluir(dados) : this.repositorio.alterar(id, dados);
    return operacao.pipe(tap(() => this.catalogo.carregar()));
  }

  alternarSituacao(id: number, ativo: boolean): Observable<T> {
    const operacao = ativo ? this.repositorio.inativar(id) : this.repositorio.ativar(id);
    return operacao.pipe(tap(() => this.catalogo.carregar()));
  }
}
