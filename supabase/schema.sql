-- PROJECT PHANTOM v2 — private single-user data store
-- Run once in Supabase SQL Editor. RLS ensures each signed-in user can only access their own rows.
create extension if not exists pgcrypto;
create table if not exists public.phantom_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  record_type text not null check (record_type in ('habit','habits','task','tasks','entry','journal','academics','fitness','coding','projects','finance','goals','calendar')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.phantom_records drop constraint if exists phantom_records_record_type_check;
alter table public.phantom_records add constraint phantom_records_record_type_check check (record_type in ('habit','habits','task','tasks','entry','journal','academics','fitness','coding','projects','finance','goals','calendar'));
create index if not exists phantom_records_user_type_created_idx on public.phantom_records(user_id,record_type,created_at desc);
alter table public.phantom_records enable row level security;
drop policy if exists "Users can read their own Phantom records" on public.phantom_records;
create policy "Users can read their own Phantom records" on public.phantom_records for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users can create their own Phantom records" on public.phantom_records;
create policy "Users can create their own Phantom records" on public.phantom_records for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update their own Phantom records" on public.phantom_records;
create policy "Users can update their own Phantom records" on public.phantom_records for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own Phantom records" on public.phantom_records;
create policy "Users can delete their own Phantom records" on public.phantom_records for delete to authenticated using (auth.uid() = user_id);
create or replace function public.set_phantom_updated_at() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end; $$;
drop trigger if exists phantom_records_updated_at on public.phantom_records;
create trigger phantom_records_updated_at before update on public.phantom_records for each row execute function public.set_phantom_updated_at();
