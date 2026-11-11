-- ============================================================
--  Demorix777 — схема админки (Supabase / PostgreSQL)
--  Как применить: Supabase → SQL Editor → New query → вставить
--  весь этот файл → Run. Повторный запуск безопасен.
-- ============================================================

-- ------------------------------------------------------------
-- 1. Профили (логин + роль)
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
grant select on public.profiles to anon, authenticated;
grant update on public.profiles to authenticated;

-- ------------------------------------------------------------
-- 2. is_admin() — используется во всех политиках
-- ------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role = 'admin'
  );
$$;

grant execute on function public.is_admin() to anon, authenticated;

-- ------------------------------------------------------------
-- 3. Профиль создаётся автоматически при регистрации.
--    Первый зарегистрированный аккаунт получает роль admin.
-- ------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base_name text;
  final_name text;
  n int := 0;
  assigned text := 'user';
begin
  base_name := coalesce(nullif(new.raw_user_meta_data->>'username', ''), split_part(new.email, '@', 1));
  final_name := base_name;

  loop
    exit when not exists (select 1 from public.profiles where lower(username) = lower(final_name));
    n := n + 1;
    final_name := base_name || n::text;
    exit when n > 50;
  end loop;

  if not exists (select 1 from public.profiles where role = 'admin') then
    assigned := 'admin';
  end if;

  insert into public.profiles (id, username, role)
  values (new.id, final_name, assigned)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- 4. Контент сайта: одна строка = один блок (texts, gallery, ...)
-- ------------------------------------------------------------
create table if not exists public.site_content (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

alter table public.site_content enable row level security;
grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;

drop policy if exists "content read all" on public.site_content;
create policy "content read all" on public.site_content
  for select using (true);

drop policy if exists "content admin insert" on public.site_content;
create policy "content admin insert" on public.site_content
  for insert with check (public.is_admin());

drop policy if exists "content admin update" on public.site_content;
create policy "content admin update" on public.site_content
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "content admin delete" on public.site_content;
create policy "content admin delete" on public.site_content
  for delete using (public.is_admin());

-- ------------------------------------------------------------
-- 5. Файлы (фото, музыка, звуки)
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "site media read" on storage.objects;
create policy "site media read" on storage.objects
  for select using (bucket_id = 'site-media');

drop policy if exists "site media admin insert" on storage.objects;
create policy "site media admin insert" on storage.objects
  for insert with check (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "site media admin update" on storage.objects;
create policy "site media admin update" on storage.objects
  for update using (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "site media admin delete" on storage.objects;
create policy "site media admin delete" on storage.objects
  for delete using (bucket_id = 'site-media' and public.is_admin());

-- ------------------------------------------------------------
-- 6. Политики на профили: читать можно всем, менять — админу
-- ------------------------------------------------------------
drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles
  for select using (true);

drop policy if exists "profiles admin update" on public.profiles;
create policy "profiles admin update" on public.profiles
  for update using (public.is_admin()) with check (public.is_admin());

-- Готово. Дальше: зарегистрируйся в admin.html и проверь
-- select username, role from public.profiles;
