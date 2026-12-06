-- MY IT ACADEMY: table used by index.html to save each user's learning progress.
-- Run this in Supabase -> SQL Editor if the progress table/policies do not exist yet.

create table if not exists public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "mia_progress_select_own" on public.progress;
create policy "mia_progress_select_own"
  on public.progress for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "mia_progress_insert_own" on public.progress;
create policy "mia_progress_insert_own"
  on public.progress for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "mia_progress_update_own" on public.progress;
create policy "mia_progress_update_own"
  on public.progress for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on table public.progress to authenticated;
