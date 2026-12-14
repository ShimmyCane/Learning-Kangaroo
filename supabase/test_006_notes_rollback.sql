-- Rollback test for 006_notes.sql. Runs the migration, checks it, and rolls everything back.
-- Expected: the last select returns 1 row (the test note), and the table is gone after the rollback.
begin;
\i supabase/006_notes.sql
insert into public.lkg_notes (local_id, note_text, page, version, status) values ('test-1', 'rollback test', 'test', '0', 'open');
select count(*) as test_rows from public.lkg_notes where local_id = 'test-1';
rollback;
