-- ============================================================================
-- Learning Kangaroo: notes for improvement, synced from the settings panel.
-- Family Supabase project. Prefix: lkg_   App: learning-kangaroo
-- Safe to re-run. Test first with test_006_notes_rollback.sql.
--
-- lkg_notes  one row per note: the text, the page it was written on, the version, and a status
--            (open, done, archived). local_id is the id the device gave the note, so a note is
--            never duplicated. No names.
-- Same access as the other lkg_ tables (see 003). The family-only rule is a separate decision.
-- ============================================================================

create table if not exists public.lkg_notes (
    id           uuid primary key default gen_random_uuid(),
    local_id     text not null unique,
    note_text    text not null default '',
    page         text not null default '',
    version      text not null default '',
    note_date    date,
    status       text not null default 'open' check (status in ('open', 'done', 'archived')),
    created_at   timestamptz not null default now(),
    updated_at   timestamptz not null default now()
);

alter table public.lkg_notes enable row level security;

drop policy if exists "Authenticated can manage lkg_notes" on public.lkg_notes;
create policy "Authenticated can manage lkg_notes" on public.lkg_notes for all to authenticated using (true) with check (true);

revoke all on public.lkg_notes from anon;

comment on table public.lkg_notes is 'Learning Kangaroo: notes for improvement from the settings panel (page, version, status). No names.';

insert into public.app_table_registry (app, object_name, object_type, access, description, repo)
select 'learning-kangaroo', 'lkg_notes', 'table', 'owner', 'Learning Kangaroo: notes for improvement from the settings panel.', 'ShimmyCane/Learning-Kangaroo'
where not exists (select 1 from public.app_table_registry r where r.app = 'learning-kangaroo' and r.object_name = 'lkg_notes');
