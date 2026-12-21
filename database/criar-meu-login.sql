-- Cria (ou atualiza) o seu login de dono direto no Neon.
--
-- COMO USAR:
-- 1. Abra o SQL Editor do Neon.
-- 2. Cole este texto LA, troque TROQUE-ESTA-SENHA pela sua senha
--    (somente dentro do SQL Editor) e clique em Run.
-- 3. NAO salve a senha real neste arquivo nem no GitHub.
--
-- A senha e guardada com hash bcrypt (pgcrypto), nunca em texto puro.
-- Para criar outro administrador depois, copie o INSERT trocando
-- username, display_name e role ('admin' ou 'viewer').

INSERT INTO panel_users (username, display_name, password_hash, role)
VALUES ('pedro', 'Pedro', crypt('TROQUE-ESTA-SENHA', gen_salt('bf', 12)), 'owner')
ON CONFLICT (username) DO UPDATE
SET display_name = EXCLUDED.display_name,
    password_hash = EXCLUDED.password_hash,
    role = EXCLUDED.role,
    is_active = true;
