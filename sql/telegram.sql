-- MY IT ACADEMY: Telegram-уведомления. Запустить ОДИН раз в Supabase -> SQL Editor.

-- 1) привязка аккаунта ученика к чату Telegram
create table if not exists public.tg_links (
  user_id uuid primary key references auth.users(id) on delete cascade,
  code text unique,
  chat_id bigint unique,
  linked_at timestamptz,
  created_at timestamptz default now()
);
alter table public.tg_links enable row level security;
drop policy if exists mia_tg_sel on public.tg_links; create policy mia_tg_sel on public.tg_links for select to authenticated using (user_id=auth.uid() or public.is_admin());
drop policy if exists mia_tg_ins on public.tg_links; create policy mia_tg_ins on public.tg_links for insert to authenticated with check (user_id=auth.uid());
drop policy if exists mia_tg_upd on public.tg_links; create policy mia_tg_upd on public.tg_links for update to authenticated using (user_id=auth.uid()) with check (user_id=auth.uid());
-- ученик может менять только код; chat_id пишет только бот
revoke all on public.tg_links from authenticated;
grant select on public.tg_links to authenticated;
grant insert (user_id, code) on public.tg_links to authenticated;
grant update (code) on public.tg_links to authenticated;

-- 2) объявления для рассылки
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text default '',
  sent boolean not null default false,
  created_at timestamptz default now()
);
alter table public.announcements enable row level security;
drop policy if exists mia_ann_read on public.announcements; create policy mia_ann_read on public.announcements for select to authenticated using (true);
drop policy if exists mia_ann_admin on public.announcements; create policy mia_ann_admin on public.announcements for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.announcements to authenticated;

-- 3) отметка «о проверке уже сообщили в Telegram»
alter table public.submissions add column if not exists tg_notified boolean not null default false;
update public.submissions set tg_notified = true where status = 'checked';  -- старые оценки не рассылаем
