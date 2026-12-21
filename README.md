# Painel MTA Pro — Site v0.3 (somente o site)

Apresentacao do produto para clientes + login de usuarios cadastrados
no Neon. Sem tela de criar login, sem primeiro acesso e sem script do
MTA nesta etapa.

## Estrutura por camadas

```text
public/
  index.html              apresentacao / portfolio do produto
  login.html              login de usuario ja cadastrado
  dashboard.html          area interna apos o login
  assets/css/             base, landing, auth, dashboard
                          + desktop.css (computador) e mobile.css (telefone)
  assets/js/              api, landing, login, dashboard
api/
  auth/login.js           confere usuario/senha no Neon e abre sessao
  auth/me.js              quem esta logado
  auth/logout.js          encerra a sessao
  health.js               testa se o Neon esta conectado
  _lib/                   conexao com o banco e sessoes
database/
  schema.sql              tabelas (rodar no SQL Editor do Neon)
  criar-meu-login.sql     cria seu usuario de dono direto no Neon
docs/
  CONECTAR-NEON-VERCEL.md passo a passo do banco + Vercel
```

## Comecar

Siga `docs/CONECTAR-NEON-VERCEL.md`: criar o projeto no Neon, colocar
a connection string como `DATABASE_URL` na Vercel, redeploy, rodar os
dois SQL no Neon e entrar por `/login.html`.
