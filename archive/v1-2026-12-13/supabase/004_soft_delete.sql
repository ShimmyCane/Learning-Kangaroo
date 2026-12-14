-- Learning Kangaroo: soft deletes for the notebook and the diary. A deleted entry stays in the table
-- with deleted = true, so the deletion reaches every device and does not come back on the next sync.
alter table public.lkg_notebook add column if not exists deleted boolean not null default false;
alter table public.lkg_diary add column if not exists deleted boolean not null default false;
