begin;

select plan(10);

insert into auth.users (id, aud, role, email, encrypted_password, email_confirmed_at)
values
  ('00000000-0000-4000-8000-0000000000a1', 'authenticated', 'authenticated', 'leaving@example.test', '', now()),
  ('00000000-0000-4000-8000-0000000000a2', 'authenticated', 'authenticated', 'staying@example.test', '', now())
on conflict (id) do nothing;

insert into public.profiles (id, preferred_language)
values
  ('00000000-0000-4000-8000-0000000000a1', 'en'),
  ('00000000-0000-4000-8000-0000000000a2', 'en');

insert into public.bookmarks (user_id, surah_number, ayah_number)
values
  ('00000000-0000-4000-8000-0000000000a1', 1, 1),
  ('00000000-0000-4000-8000-0000000000a2', 1, 2);

insert into public.reading_progress (user_id, surah_number, ayah_number)
values
  ('00000000-0000-4000-8000-0000000000a1', 2, 5),
  ('00000000-0000-4000-8000-0000000000a2', 2, 6);

insert into public.user_notes (user_id, client_id, surah_number, ayah_number, content)
values
  ('00000000-0000-4000-8000-0000000000a1', '00000000-0000-4000-8000-0000000000b1', 1, 1, 'Leaving user note'),
  ('00000000-0000-4000-8000-0000000000a2', '00000000-0000-4000-8000-0000000000b2', 1, 2, 'Staying user note');

-- Anonymous callers cannot execute it.
set local role anon;
select throws_ok(
  $$select public.delete_my_account()$$,
  '42501',
  null,
  'anon cannot execute delete_my_account'
);

-- A signed-in role with no user id is rejected and deletes nothing.
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '', true);
select throws_ok(
  $$select public.delete_my_account()$$,
  null,
  null,
  'a request without a user id is rejected'
);

-- A signed-in user deletes only their own account.
reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-4000-8000-0000000000a1', true);
select lives_ok($$select public.delete_my_account()$$, 'a signed-in user can delete their own account');

reset role;
select is((select count(*)::integer from auth.users where id = '00000000-0000-4000-8000-0000000000a1'), 0, 'the auth user is removed');
select is((select count(*)::integer from public.profiles where id = '00000000-0000-4000-8000-0000000000a1'), 0, 'the profile is removed');
select is((select count(*)::integer from public.bookmarks where user_id = '00000000-0000-4000-8000-0000000000a1'), 0, 'bookmarks are removed');
select is((select count(*)::integer from public.reading_progress where user_id = '00000000-0000-4000-8000-0000000000a1'), 0, 'reading progress is removed');
select is((select count(*)::integer from public.user_notes where user_id = '00000000-0000-4000-8000-0000000000a1'), 0, 'notes are removed');

-- The other user is untouched.
select is(
  (select count(*)::integer from auth.users where id = '00000000-0000-4000-8000-0000000000a2'),
  1,
  'the other auth user remains'
);
select is(
  (select (select count(*) from public.bookmarks where user_id = '00000000-0000-4000-8000-0000000000a2')
        + (select count(*) from public.user_notes where user_id = '00000000-0000-4000-8000-0000000000a2')
        + (select count(*) from public.profiles where id = '00000000-0000-4000-8000-0000000000a2'))::integer,
  3,
  'the other user data remains'
);

select * from finish();

rollback;
