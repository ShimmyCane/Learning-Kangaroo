-- ============================================================================
-- Learning Kangaroo: drawn scenes (a pen drawing, saved as vector strokes, with a title). Family Supabase project.
-- Scenes are kept for later refinement. Only family accounts can read or write them.
-- Tested in a rolled-back transaction, then applied. Safe to re-run.
-- ============================================================================

create table if not exists public.lkg_scenes (
  id          uuid primary key default gen_random_uuid(),
  who         text not null check (who in ('younger', 'older')),
  title       text not null default '',
  strokes     jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

alter table public.lkg_scenes enable row level security;

drop policy if exists "Family can manage lkg_scenes" on public.lkg_scenes;
create policy "Family can manage lkg_scenes" on public.lkg_scenes for all to authenticated
  using (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid())) with check (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()));

revoke all on public.lkg_scenes from anon;
