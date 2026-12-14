# Painel de Gestão de Oferta · Frontend

Interface web do MVP do painel de gestão da oferta ambulatorial da Secretaria de Saúde. Mostra o painel de oferta, ocupação, demanda e fila por item, com classificação de risco e diagnóstico assistencial, e permite registrar ofertas, produção, remanejamentos, movimentos da fila, cadastros e parâmetros.

Os requisitos, casos de uso e a arquitetura estão no repositório `painel-oferta-docs`. A API está no repositório `painel-oferta-api`.

## Tecnologias

- Angular 22 (componentes standalone, signals, sem zone.js)
- Tailwind CSS 4
- Spartan UI (helm em `libs/ui`, brain em `@spartan-ng/brain`)
- Ícones Lucide via `@ng-icons/lucide`
- Vitest para testes unitários

## Arquitetura

O código segue a Clean Architecture, com dependências apontando sempre para dentro:

```
src/app
├── domain            modelos, regras de apresentação (faixas e diagnósticos) e contratos de repositório
├── application       casos de uso (um por caso de uso do documento) e estado global em signals
├── infrastructure    repositórios HTTP, interceptadores, armazenamento da sessão e providers
└── presentation      páginas, layout, componentes, pipes e guards
```

- `domain` não conhece Angular HTTP nem a API: só tipos e classes abstratas.
- `application` usa apenas os contratos do domínio, injetados por classe abstrata.
- `infrastructure` implementa os contratos e é ligada em `provideInfraestrutura()`.
- `presentation` chama casos de uso e lê o estado; não faz chamadas HTTP diretas.

## Executar com Docker

O backend precisa estar rodando na porta 8080 da máquina (veja o README do `painel-oferta-api`, que sobe a API e o PostgreSQL com `docker compose up --build`).

```bash
docker compose up --build
```

A aplicação fica em http://localhost:4200. O nginx serve os arquivos e encaminha `/api` para o backend.

| Variável | Padrão | Uso |
| --- | --- | --- |
| `API_URL` | `http://host.docker.internal:8080` | Endereço da API para onde o nginx encaminha `/api` |

Sem o compose:

```bash
docker build -t painel-oferta-web .
docker run --rm -p 4200:80 --add-host host.docker.internal:host-gateway painel-oferta-web
```

## Executar em desenvolvimento

Requer Node.js 22 ou mais recente.

```bash
npm ci
npm start
```

A aplicação abre em http://localhost:4200 e o `proxy.conf.json` encaminha `/api` para http://localhost:8080.

## Testes e build

```bash
npm test -- --watch=false
npm run build
```

## Usuários de exemplo

Criados pela migração do backend:

| E-mail | Senha | Perfil |
| --- | --- | --- |
| admin@painel.local | Admin@123 | Administrador |
| gestor.central@painel.local | Gestor@123 | Gestor central (GRAMB) |
| gestor.regional@painel.local | Regional@123 | Gestor regional (IV Geres) |

## Telas

| Rota | Tela | Quem altera |
| --- | --- | --- |
| `/painel` | Painel com resumo por classificação e tabela de indicadores | Consulta para todos |
| `/painel/itens/:id` | Detalhamento do item: indicadores, série mensal, fila por Geres e oferta por unidade | Consulta para todos |
| `/ofertas` | Ofertas por competência e registro de nova oferta com cotas | Administrador e gestor central |
| `/ofertas/:id` | Produção das cotas e remanejamento de vagas | Administrador e gestor central |
| `/fila` | Movimento mensal da fila | Todos; o gestor regional só na própria Geres |
| `/remanejamentos` | Histórico de remanejamentos | Consulta para todos |
| `/itens`, `/geres`, `/unidades` | Cadastros | Administrador |
| `/parametros` | Parâmetros do score, da classificação e do diagnóstico | Administrador |
