export type Perfil = 'ADMINISTRADOR' | 'GESTOR_CENTRAL' | 'GESTOR_REGIONAL';

export const ROTULOS_PERFIL: Record<Perfil, string> = {
  ADMINISTRADOR: 'Administrador',
  GESTOR_CENTRAL: 'Gestor central',
  GESTOR_REGIONAL: 'Gestor regional',
};

export interface UsuarioSessao {
  id: number;
  nome: string;
  email: string;
  perfil: Perfil;
  geresId: number | null;
}

export interface Sessao {
  token: string;
  expiraEm: string;
  usuario: UsuarioSessao;
}

export interface Credenciais {
  email: string;
  senha: string;
}
