-- ============================================================
--  Выдать / снять роль админа. Supabase → SQL Editor → Run.
--  Ник — как в поле «Логин» на admin.html.
-- ============================================================

-- 1) Выдать админку
update public.profiles
   set role = 'admin'
 where lower(username) = lower('Demor1313');

-- 2) Проверить
select username, role, created_at
  from public.profiles
 where role = 'admin';

-- 3) Забрать админку (раскомментировать при необходимости)
-- update public.profiles set role = 'user'
--  where lower(username) = lower('Demor1313');

-- Если аккаунта ещё нет — сначала зарегистрируйся на admin.html
-- («Создать аккаунт»), потом запусти этот файл.
