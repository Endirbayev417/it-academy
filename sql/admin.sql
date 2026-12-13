-- MY IT ACADEMY: админ-панель, домашние задания, блокировка. Запустить ОДИН раз в Supabase -> SQL Editor.
-- 1) ВПИШИТЕ СВОЙ EMAIL в последней строке файла (сначала зарегистрируйтесь на сайте этим email).

create table if not exists public.profiles (user_id uuid primary key references auth.users(id) on delete cascade, email text, premium boolean default false, created_at timestamptz default now());
alter table public.profiles add column if not exists blocked boolean not null default false;
alter table public.profiles add column if not exists created_at timestamptz default now();
alter table public.profiles enable row level security;

insert into public.profiles(user_id,email) select id,email from auth.users on conflict do nothing;
create or replace function public.mia_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(user_id,email) values(new.id,new.email) on conflict do nothing; return new; end $$;
drop trigger if exists mia_new_user on auth.users;
create trigger mia_new_user after insert on auth.users for each row execute function public.mia_new_user();

create table if not exists public.admins (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean language sql security definer stable set search_path=public as $$ select exists(select 1 from public.admins where user_id=auth.uid()) $$;
create or replace function public.is_blocked() returns boolean language sql security definer stable set search_path=public as $$ select coalesce((select blocked from public.profiles where user_id=auth.uid()),false) $$;
drop policy if exists mia_admins_self on public.admins; create policy mia_admins_self on public.admins for select to authenticated using (user_id=auth.uid());

-- профили: ученик видит свой, админ видит и меняет все
drop policy if exists mia_prof_own on public.profiles; create policy mia_prof_own on public.profiles for select to authenticated using (user_id=auth.uid() or public.is_admin());
drop policy if exists mia_prof_admin_upd on public.profiles; create policy mia_prof_admin_upd on public.profiles for update to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.profiles to authenticated; grant update on public.profiles to authenticated;

-- прогресс: админ читает всё, заблокированный не пишет
drop policy if exists mia_progress_admin_sel on public.progress; create policy mia_progress_admin_sel on public.progress for select to authenticated using (public.is_admin());
drop policy if exists mia_progress_insert_own on public.progress; create policy mia_progress_insert_own on public.progress for insert to authenticated with check ((select auth.uid())=user_id and not public.is_blocked());
drop policy if exists mia_progress_update_own on public.progress; create policy mia_progress_update_own on public.progress for update to authenticated using ((select auth.uid())=user_id and not public.is_blocked()) with check ((select auth.uid())=user_id and not public.is_blocked());

-- правки уроков (читают все, пишет админ)
create table if not exists public.lesson_overrides (id text primary key, lang text not null, lesson_id text not null, fields jsonb not null default '{}', updated_at timestamptz default now());
alter table public.lesson_overrides enable row level security;
drop policy if exists mia_ov_read on public.lesson_overrides; create policy mia_ov_read on public.lesson_overrides for select to anon, authenticated using (true);
drop policy if exists mia_ov_admin on public.lesson_overrides; create policy mia_ov_admin on public.lesson_overrides for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select on public.lesson_overrides to anon, authenticated; grant insert, update, delete on public.lesson_overrides to authenticated;

-- домашние задания
create table if not exists public.homework (id uuid primary key default gen_random_uuid(), title text not null, body text default '', lesson_id text, due date, created_at timestamptz default now());
alter table public.homework enable row level security;
drop policy if exists mia_hw_read on public.homework; create policy mia_hw_read on public.homework for select to authenticated using (true);
drop policy if exists mia_hw_admin on public.homework; create policy mia_hw_admin on public.homework for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.homework to authenticated;

create table if not exists public.submissions (id uuid primary key default gen_random_uuid(), hw_id uuid not null references public.homework(id) on delete cascade, user_id uuid not null references auth.users(id) on delete cascade, email text, text text not null, status text not null default 'new', grade int, comment text, created_at timestamptz default now(), unique(hw_id,user_id));
alter table public.submissions enable row level security;
drop policy if exists mia_sub_sel on public.submissions; create policy mia_sub_sel on public.submissions for select to authenticated using (user_id=auth.uid() or public.is_admin());
drop policy if exists mia_sub_ins on public.submissions; create policy mia_sub_ins on public.submissions for insert to authenticated with check (user_id=auth.uid() and status='new' and not public.is_blocked());
drop policy if exists mia_sub_upd on public.submissions; create policy mia_sub_upd on public.submissions for update to authenticated using ((user_id=auth.uid() and status='new' and not public.is_blocked()) or public.is_admin()) with check ((user_id=auth.uid() and status='new') or public.is_admin());
drop policy if exists mia_sub_del on public.submissions; create policy mia_sub_del on public.submissions for delete to authenticated using (public.is_admin());
grant select, insert, update, delete on public.submissions to authenticated;

-- удаление ученика (только админ)
create or replace function public.admin_delete_user(uid uuid) returns void language plpgsql security definer set search_path=public as $$
begin if not public.is_admin() then raise exception 'not admin'; end if; if uid=auth.uid() then raise exception 'cannot delete yourself'; end if; delete from auth.users where id=uid; end $$;
revoke all on function public.admin_delete_user(uuid) from public, anon; grant execute on function public.admin_delete_user(uuid) to authenticated;
grant execute on function public.is_admin(), public.is_blocked() to authenticated, anon;

-- >>> ВПИШИТЕ СВОЙ EMAIL и запустите: <<<
insert into public.admins(user_id) select id from auth.users where email='bendirbayev@gmail.com' on conflict do nothing;
