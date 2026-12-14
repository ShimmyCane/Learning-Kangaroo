-- ============================================================================
-- Learning Kangaroo: family-only access to every lkg_ table.
-- Family Supabase project. Safe to re-run. Replaces the "Authenticated can manage" policies from 001, 003, 005 and 006.
--
-- A signed-in user may read and write these tables only if they hold a role in public.family_user_roles
-- (the family's own accounts). Anyone else who can sign in to the project sees nothing.
-- family_user_roles already lets each user read their own row, so the check works for the family account.
-- ============================================================================

do $$
declare t text;
begin
  foreach t in array array['lkg_reviews', 'lkg_profiles', 'lkg_notebook', 'lkg_diary', 'lkg_checkins', 'lkg_homework_answers', 'lkg_notes']
  loop
    execute format('drop policy if exists %I on public.%I', 'Authenticated can manage ' || t, t);
    execute format('drop policy if exists %I on public.%I', 'Family can manage ' || t, t);
    execute format(
      'create policy %I on public.%I for all to authenticated using (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid())) with check (exists (select 1 from public.family_user_roles r where r.user_id = auth.uid()))',
      'Family can manage ' || t, t);
  end loop;
end $$;
