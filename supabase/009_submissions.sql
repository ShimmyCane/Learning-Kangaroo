-- ============================================================================
-- Learning Kangaroo: submitted sheets (answers and the pen strokes). Family Supabase project.
-- A child's submitted work: the answers as typed, and the pen strokes as vector lines (small).
-- Only family accounts can read or write it. Names stay in lkg_children, never here.
-- Tested in a rolled-back transaction, then applied. Safe to re-run.
-- ============================================================================

create table if not exists public.lkg_submissions (
  id           uuid primary key default gen_random_uuid(),
  who          text not null check (who in ('younger', 'older')),
  set_code     text not null,
  lesson_no    integer not null check (lesson_no between 1 and 9),
  answers      jsonb not null default '[]'::jsonb,
  strokes      jsonb not null default '[]'::jsonb,
  submitted_on date not null default current_date,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

alter table public.lkg_submissions enable row level security;

drop policy if exists "Family can manage lkg_submissions" on public.lkg_submissions;
create policy "Family can manage lkg_submissions" on public.lkg_submissions for all to authenticated
  using (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()))
  with check (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()));

revoke all on public.lkg_submissions from anon;
