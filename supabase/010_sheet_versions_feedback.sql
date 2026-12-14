-- ============================================================================
-- Learning Kangaroo: sheet versions and feedback. Family Supabase project.
-- Each made sheet keeps its code; a change makes a new version (LK-DA4 v1, v2, ...).
-- Feedback is kept against the sheet code (and version). Only family accounts can read or write.
-- Tested in a rolled-back transaction, then applied. Safe to re-run.
-- ============================================================================

create table if not exists public.lkg_sheet_versions (
  id          uuid primary key default gen_random_uuid(),
  code        text not null,
  track       text not null check (track in ('younger', 'older')),
  kind        text not null,
  number      integer not null check (number >= 1),
  version     integer not null default 1 check (version >= 1),
  rule        text not null default '',
  record      jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  unique (code, version)
);

create table if not exists public.lkg_feedback (
  id          uuid primary key default gen_random_uuid(),
  code        text not null,
  version     integer,
  text        text not null,
  created_at  timestamptz not null default now()
);

alter table public.lkg_sheet_versions enable row level security;
alter table public.lkg_feedback enable row level security;

drop policy if exists "Family can manage lkg_sheet_versions" on public.lkg_sheet_versions;
create policy "Family can manage lkg_sheet_versions" on public.lkg_sheet_versions for all to authenticated
  using (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid())) with check (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()));

drop policy if exists "Family can manage lkg_feedback" on public.lkg_feedback;
create policy "Family can manage lkg_feedback" on public.lkg_feedback for all to authenticated
  using (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid())) with check (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()));

revoke all on public.lkg_sheet_versions from anon;
revoke all on public.lkg_feedback from anon;
