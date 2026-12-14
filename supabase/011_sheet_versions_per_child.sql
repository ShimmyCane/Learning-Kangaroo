-- ============================================================================
-- Learning Kangaroo: sheet versions and feedback are per child. Family Supabase project.
-- Both children can have a sheet with the same code (LK-DA4), so the unique key includes the track,
-- and feedback records which child it is for. Tested in a rolled-back transaction, then applied. Safe to re-run.
-- ============================================================================

alter table public.lkg_sheet_versions drop constraint if exists lkg_sheet_versions_code_version_key;
alter table public.lkg_sheet_versions add constraint lkg_sheet_versions_track_code_version_key unique (track, code, version);

alter table public.lkg_feedback add column if not exists track text check (track in ('younger', 'older'));
