# Painel MTA Pro — Base v0.2 (site + login)

Painel web para administradores de servidor MTA: San Andreas, com
apresentacao do produto para clientes e login individual guardado no Neon.

## Estrutura por camadas

```text
public/
  index.html              apresentacao / portfolio do produto (clientes)
  login.html              login de usuario ja cadastrado
  setup.html              cria o primeiro login (dono) — funciona uma vez
  dashboard.html          area interna apos o login
  assets/css/
    base.css              cores, botoes e base visual
    landing.css           pagina de apresentacao + cena 3D
    auth.css              telas de login e primeiro acesso
    dashboard.css         area interna
    desktop.css           ajustes para computador
    mobile.css            ajustes para telefone
  assets/js/
    api.js                chamadas para a API
    landing.js            animacoes e inclinacao 3D
    login.js / setup.js / dashboard.js
api/
  auth/setup.js           cria o primeiro usuario no Neon
  auth/login.js           confere usuario/senha e abre sessao
  auth/me.js              quem esta logado
  auth/logout.js          encerra a sessao
  commands.js             fila de acoes (exige login owner/admin)
  bridge/poll.js          rota que o resource Lua chama
  _lib/                   banco, senhas/sessoes e lista branca de acoes
database/schema.sql       tabelas do Neon/Postgres
mta-resource/             ponte Lua que roda dentro do servidor MTA
docs/                     arquitetura e seguranca
```

## Colocar no ar

1. Envie esta pasta para um repositorio **privado** no GitHub.
2. Importe o repositorio na Vercel.
3. Na Vercel, em Environment Variables, cadastre:
   - `DATABASE_URL` — connection string do Neon (**somente aqui**, nunca no codigo)
   - `ADMIN_BOOTSTRAP_TOKEN` — um token longo e aleatorio, inventado por voce
   - `BRIDGE_SERVER_ID` e `BRIDGE_API_KEY` — para a ponte Lua (proxima etapa)
4. Faca o deploy, abra `/setup.html`, crie seu login (usuario `pedro`)
   usando o token de instalacao e a senha que voce escolher.
5. Depois disso a tela de criacao se fecha sozinha. Entre por `/login.html`.

> Se a connection string do Neon ja foi compartilhada em chat ou outro
> lugar, gere uma senha nova no Neon antes de usar e cadastre a nova
> na Vercel.
