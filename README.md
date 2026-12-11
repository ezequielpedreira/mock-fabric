# Mock Fabric

Simulados para as certificações DP-600 e DP-700 do Microsoft Fabric.

## Desenvolvimento

Use Node.js 24 e npm. O `package-lock.json` é a fonte das versões instaladas,
inclusive na Vercel.

```sh
npm ci
npm test
npm run build
```

## Banco de dados

Para preparar um banco descartável, use o ambiente **local** do Supabase
(`supabase start` e `supabase db reset --local`). Não execute o reset em um
banco compartilhado. Configure as variáveis públicas do cliente para esse
ambiente antes de testar login, Treino, Prova ou Feedback.

A lista de administradores não é preenchida por migrations. O responsável
pelo banco deve cadastrar explicitamente a conta autorizada em
`public.admin_users` depois que ela existir em `auth.users`.

As migrações usam os identificadores do histórico de produção. As correções
nas migrações antigas permitem criar um banco novo sem objetos pré-existentes;
não é preciso reaplicá-las no banco de produção.
