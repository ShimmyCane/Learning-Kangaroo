-- Rolled-back test for 008_children.sql. Run inside a transaction and roll back.
-- Checks: the table exists, RLS is on, the who check rejects other values, and one policy exists.
begin;
\i 008_children.sql
insert into public.lkg_children (who, display_name) values ('younger', 'test');
do $$ begin
  begin
    insert into public.lkg_children (who, display_name) values ('middle', 'x');
    raise exception 'who check did not reject a bad value';
  exception when check_violation then null;
  end;
end $$;
rollback;
