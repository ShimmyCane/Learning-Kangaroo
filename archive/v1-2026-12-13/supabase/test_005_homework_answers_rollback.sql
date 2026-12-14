-- Rollback test for 005: runs the migration, checks the table, the rules and the unique key, then rolls back.
begin;
-- ============================================================================
-- Learning Kangaroo: on-screen homework answers, per child and week
-- Family Supabase project. Signed-in family account only. Prefix: lkg_   App: learning-kangaroo
-- Safe to re-run. Test first with test_005_homework_answers_rollback.sql.
--
-- No names in this table. Children are 'younger' and 'older', as in lkg_reviews.
-- lkg_homework_answers  one row per child, week and item: what was typed, and whether it was right.
-- The maker keeps the answers on the device first and sends them here when signed in (upsert by who, week, item).
-- ============================================================================

create table if not exists public.lkg_homework_answers (
    id          uuid primary key default gen_random_uuid(),
    who         text not null check (who in ('younger', 'older')),
    week_no     integer not null,
    item_id     text not null,
    correct     boolean not null,
    given       text not null default '',
    entry_date  date not null default current_date,
    updated_at  timestamptz not null default now(),
    unique (who, week_no, item_id)
);

alter table public.lkg_homework_answers enable row level security;

drop policy if exists "Authenticated can manage lkg_homework_answers" on public.lkg_homework_answers;
create policy "Authenticated can manage lkg_homework_answers" on public.lkg_homework_answers for all to authenticated using (true) with check (true);

revoke all on public.lkg_homework_answers from anon;

comment on table public.lkg_homework_answers is 'Learning Kangaroo: on-screen homework answers per child, week and item, marked right or wrong. No names.';

insert into public.app_table_registry (app, object_name, object_type, access, description, repo)
select 'learning-kangaroo', t.name, 'table', 'owner', t.description, 'ShimmyCane/Learning-Kangaroo'
from (values
    ('lkg_homework_answers', 'Learning Kangaroo: on-screen homework answers, right or wrong, per child and week.')
) as t(name, description)
where not exists (select 1 from public.app_table_registry r where r.app = 'learning-kangaroo' and r.object_name = t.name);
-- checks
insert into public.lkg_homework_answers (who, week_no, item_id, correct, given) values ('older', 3, 'v0', true, '12');
do $$ begin
  begin insert into public.lkg_homework_answers (who, week_no, item_id, correct) values ('someone', 3, 'v1', false); raise exception 'bad who accepted'; exception when check_violation then null; end;
  begin insert into public.lkg_homework_answers (who, week_no, item_id, correct) values ('older', 3, 'v0', false); raise exception 'duplicate item accepted'; exception when unique_violation then null; end;
end $$;
select (select count(*) from public.lkg_homework_answers) as homework_rows;
rollback;
