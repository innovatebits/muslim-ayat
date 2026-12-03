-- Personal data is only available to signed-in users. Remove any default
-- privileges the anon role may hold so access is denied at the grant level,
-- independent of platform defaults and in addition to RLS policies.
revoke all
  on table public.profiles, public.bookmarks, public.reading_progress, public.user_notes
  from anon;
