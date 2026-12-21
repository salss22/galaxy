# Criar o banco no Neon e conectar na Vercel

## 1. Criar o projeto no Neon

1. Entre em https://console.neon.tech e faca login.
2. Clique em **New Project**.
3. Nome: `painel-mta`. Banco: pode deixar `neondb`.
4. Regiao: escolha a mais perto de voce entre as disponiveis.
5. Clique em **Create Project**.

> Se voce ja tem o projeto criado, pule esta parte. Se a senha do banco
> ja foi compartilhada em algum chat, troque a senha do role no Neon
> antes de continuar (Branches/Roles do projeto) e use a nova.

## 2. Copiar a connection string

1. No projeto do Neon, clique em **Connect** (ou Connection Details).
2. Banco `neondb`, role dono do projeto.
3. Ligue a opcao **Pooled connection**.
4. Copie a connection string inteira. Ela comeca com `postgresql://`
   e contem a senha — trate como senha: nao cole em chat, codigo ou GitHub.

## 3. Colocar na Vercel

1. Abra o projeto do site na Vercel.
2. Va em **Settings > Environment Variables**.
3. **Key:** `DATABASE_URL`
4. **Value:** cole a connection string do Neon.
5. Ambientes: marque **Production** e **Preview**.
6. Clique em **Save**.

## 4. Fazer novo deploy

Variavel nova so vale em deploy novo:

1. Va em **Deployments**.
2. No deploy mais recente, abra o menu `...` e clique em **Redeploy**.
   (Ou faca um commit novo no GitHub, que a Vercel publica sozinha.)

## 5. Conferir se conectou

Abra no navegador:

```text
https://SEU-SITE.vercel.app/api/health
```

O certo e aparecer `"databaseConnected": true`.
Se vier `false`, confira se a variavel se chama exatamente
`DATABASE_URL`, se o valor foi colado inteiro e se houve redeploy depois.

## 6. Criar as tabelas e o seu login

1. No Neon, abra **SQL Editor**.
2. Cole o conteudo de `database/schema.sql` e clique em **Run**.
3. Cole o conteudo de `database/criar-meu-login.sql`, troque
   `TROQUE-ESTA-SENHA` pela sua senha **somente ali no SQL Editor**
   e clique em **Run**.
4. Abra `https://SEU-SITE.vercel.app/login.html` e entre com
   usuario `pedro` e a senha que voce acabou de criar.

Pronto: site no ar, banco conectado e login funcionando.
