-- Self-service account deletion.
--
-- A signed-in user can delete their own account. The function runs as its owner (needed to remove the row
-- from auth.users) but only ever deletes the caller's own row, identified by auth.uid(). Profiles, bookmarks,
-- reading progress and notes reference auth.users with ON DELETE CASCADE, so they are removed with it, as are
-- the user's sessions and identities.
--
-- Access: anon and public are denied. Only the authenticated role may execute it.
--
-- Rollback (function only; deleted accounts cannot be restored):
--   drop function if exists public.delete_my_account();

create function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller uuid := auth.uid();
begin
  if caller is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;

  delete from auth.users where id = caller;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
