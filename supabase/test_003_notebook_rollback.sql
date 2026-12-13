-- Rollback test for 003: runs the migration, checks the tables exist and the rules hold, then rolls back.
begin;
-- ============================================================================
-- Learning Kangaroo: teaching notebook, family diary and monthly check-ins
-- Family Supabase project. Signed-in family account only. Prefix: lkg_   App: learning-kangaroo
-- Safe to re-run. Test first with test_003_notebook_rollback.sql.
--
-- No names in these tables. Children are 'younger' and 'older', as in lkg_reviews.
-- lkg_profiles   one row per child: pace and the parent's own words about how they learn.
-- lkg_notebook   what the parent did, what was seen, and the later verdict (enough / over / under / missed).
-- lkg_diary      text entries in the family's own words over time: the children, the parent, the family.
-- lkg_checkins   one row per child per month: blind spots read and what to change next.
-- Pages keep these on the device first and sync here when signed in (newest updated_at wins).
-- ============================================================================

create table if not exists public.lkg_profiles (
    who           text primary key check (who in ('younger', 'older')),
    pace          text not null default '' check (pace in ('', 'quicker', 'steady', 'deliberate')),
    learning_notes text not null default '',
    next_focus    text not null default '',
    updated_at    timestamptz not null default now()
);

create table if not exists public.lkg_notebook (
    id           uuid primary key default gen_random_uuid(),
    who          text not null check (who in ('younger', 'older')),
    entry_date   date not null,
    kind         text not null,
    topic        text not null default '',
    minutes      integer check (minutes is null or minutes >= 0),
    result       text not null default '' check (result in ('', 'got it', 'shaky', 'missed')),
    error        text not null default '',
    mood         text not null default '' check (mood in ('', 'keen', 'ok', 'tired', 'upset')),
    note         text not null default '',
    verdict      text not null default '' check (verdict in ('', 'enough', 'over', 'under', 'missed')),
    verdict_note text not null default '',
    verdict_date date,
    created_at   timestamptz not null default now(),
    updated_at   timestamptz not null default now()
);
create index if not exists lkg_notebook_who_date on public.lkg_notebook (who, entry_date);

create table if not exists public.lkg_diary (
    id          uuid primary key default gen_random_uuid(),
    author      text not null check (author in ('child', 'parent', 'family')),
    who         text not null default '' check (who in ('', 'younger', 'older')),
    entry_date  date not null,
    prompt      text not null default '',
    body        text not null default '',
    sticker     text not null default '',
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now()
);
create index if not exists lkg_diary_date on public.lkg_diary (entry_date);

create table if not exists public.lkg_checkins (
    id           uuid primary key default gen_random_uuid(),
    who          text not null check (who in ('younger', 'older')),
    month        date not null,
    flags        jsonb not null default '[]'::jsonb,
    noticed      text not null default '',
    change_next  text not null default '',
    created_at   timestamptz not null default now(),
    updated_at   timestamptz not null default now(),
    unique (who, month)
);

alter table public.lkg_profiles enable row level security;
alter table public.lkg_notebook enable row level security;
alter table public.lkg_diary enable row level security;
alter table public.lkg_checkins enable row level security;

drop policy if exists "Authenticated can manage lkg_profiles" on public.lkg_profiles;
create policy "Authenticated can manage lkg_profiles" on public.lkg_profiles for all to authenticated using (true) with check (true);
drop policy if exists "Authenticated can manage lkg_notebook" on public.lkg_notebook;
create policy "Authenticated can manage lkg_notebook" on public.lkg_notebook for all to authenticated using (true) with check (true);
drop policy if exists "Authenticated can manage lkg_diary" on public.lkg_diary;
create policy "Authenticated can manage lkg_diary" on public.lkg_diary for all to authenticated using (true) with check (true);
drop policy if exists "Authenticated can manage lkg_checkins" on public.lkg_checkins;
create policy "Authenticated can manage lkg_checkins" on public.lkg_checkins for all to authenticated using (true) with check (true);

revoke all on public.lkg_profiles from anon;
revoke all on public.lkg_notebook from anon;
revoke all on public.lkg_diary from anon;
revoke all on public.lkg_checkins from anon;

comment on table public.lkg_profiles is 'Learning Kangaroo: how each child learns (pace, the parent''s notes, next focus). No names.';
comment on table public.lkg_notebook is 'Learning Kangaroo: what the parent did and saw, and the later verdict. No names.';
comment on table public.lkg_diary is 'Learning Kangaroo: the family scrapbook as text. Children, parent and family, in their own words. No names.';
comment on table public.lkg_checkins is 'Learning Kangaroo: monthly blind-spot check-ins per child.';

insert into public.app_table_registry (app, object_name, object_type, access, description, repo)
select 'learning-kangaroo', t.name, 'table', 'owner', t.description, 'ShimmyCane/Learning-Kangaroo'
from (values
    ('lkg_profiles', 'Learning Kangaroo: pace and notes per child.'),
    ('lkg_notebook', 'Learning Kangaroo: teaching notebook entries and verdicts.'),
    ('lkg_diary', 'Learning Kangaroo: family scrapbook text entries.'),
    ('lkg_checkins', 'Learning Kangaroo: monthly blind-spot check-ins.')
) as t(name, description)
where not exists (select 1 from public.app_table_registry r where r.app = 'learning-kangaroo' and r.object_name = t.name);
insert into public.lkg_notebook (who, entry_date, kind, result) values ('older', current_date, 'sheet', 'got it');
insert into public.lkg_diary (author, entry_date, body) values ('family', current_date, 'test');
do $$ begin
  begin insert into public.lkg_notebook (who, entry_date, kind) values ('someone', current_date, 'sheet'); raise exception 'bad who accepted'; exception when check_violation then null; end;
  begin insert into public.lkg_checkins (who, month) values ('older', date_trunc('month', current_date)::date); insert into public.lkg_checkins (who, month) values ('older', date_trunc('month', current_date)::date); raise exception 'duplicate month accepted'; exception when unique_violation then null; end;
end $$;
select (select count(*) from public.lkg_notebook) as notebook_rows, (select count(*) from public.lkg_diary) as diary_rows;
rollback;
