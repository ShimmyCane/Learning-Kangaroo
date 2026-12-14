-- ============================================================================
-- Learning Kangaroo: which child is which track. Family Supabase project.
-- The site labels the tracks "younger" and "older" (Joey and Roo). This table holds the
-- display name for each track, so names never appear in the repo. Only family accounts can read or write it.
-- Names are filled in by hand in the database, not in this file.
-- Safe to re-run.
-- ============================================================================

create table if not exists public.lkg_children (
  who          text primary key check (who in ('younger', 'older')),
  display_name text not null default '',
  updated_at   timestamptz not null default now()
);

alter table public.lkg_children enable row level security;

drop policy if exists "Family can manage lkg_children" on public.lkg_children;
create policy "Family can manage lkg_children" on public.lkg_children
  for all to authenticated
  using (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()))
  with check (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()));

-- Anonymous visitors get nothing from this table.
revoke all on public.lkg_children from anon;
