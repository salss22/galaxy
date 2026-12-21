# Painel Administrativo MTA — Base v0.1

Painel web (celular e computador) para administradores de servidor
MTA: San Andreas verem informacoes e executarem acoes permitidas dentro
do jogo, sem expor a porta HTTP do servidor MTA para a internet.

## Estrutura

```text
public/                 tela do painel (responsiva)
api/                    API na Vercel (login futuro, permissoes, fila)
  bridge/poll.js        rota que o resource Lua chama
  commands.js           cria comando na fila (temporario, token de bootstrap)
database/schema.sql     tabelas do Neon/Postgres
mta-resource/
  painel_bridge/        resource Lua fino que roda dentro do MTA
docs/                   arquitetura e seguranca
```

## Como colocar no ar (resumo)

1. Crie um repositorio **privado** no GitHub e envie esta pasta.
2. Importe o repositorio na Vercel.
3. Crie um banco Neon e copie a connection string.
4. Na Vercel, em Environment Variables, cadastre:
   `DATABASE_URL`, `BRIDGE_SERVER_ID`, `BRIDGE_API_KEY` e
   `ADMIN_BOOTSTRAP_TOKEN` (valores longos, aleatorios e diferentes).
5. Faca o deploy e abra `/api/health` para conferir.
6. No servidor MTA, copie `mta-resource/painel_bridge` para `resources`,
   crie `config.lua` a partir de `config.example.lua` com a URL da Vercel
   e a mesma `BRIDGE_API_KEY`, e inicie o resource.
7. Teste criando um comando `announce` pela API (ver docs) e veja a
   mensagem aparecer no jogo em poucos segundos.

> O token de bootstrap e so para o primeiro teste. Antes de liberar para
> administradores de verdade, entra o login individual com permissoes.

Leia `docs/ARQUITETURA-E-SEGURANCA.md` antes de adicionar acoes novas.
