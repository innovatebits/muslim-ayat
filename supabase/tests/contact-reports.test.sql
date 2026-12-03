begin;

select plan(11);

-- Seed one row as the table owner so read and write checks have something to protect.
insert into public.contact_reports (category, message)
values ('other', 'Seeded report used by the access tests');

set local role anon;

select throws_ok(
  $$select count(*) from public.contact_reports$$,
  '42501',
  null,
  'anon cannot read submissions'
);

select throws_ok(
  $$insert into public.contact_reports (category, message) values ('other', 'direct insert should fail')$$,
  '42501',
  null,
  'anon cannot insert directly into the table'
);

select throws_ok(
  $$update public.contact_reports set status = 'closed'$$,
  '42501',
  null,
  'anon cannot update submissions'
);

select lives_ok(
  $$select public.submit_contact_report('quran-text', 2::smallint, 255::smallint, 'QUL Uthmani', 'Possible typo in this ayah text.', 'reader@example.test', 'hash-a')$$,
  'anon can submit through the function'
);

select throws_ok(
  $$select public.submit_contact_report('not-a-category', null, null, null, 'Valid length message here.', null, 'hash-b')$$,
  '23514',
  null,
  'an unknown category is rejected'
);

select throws_ok(
  $$select public.submit_contact_report('other', null, null, null, 'short', null, 'hash-b')$$,
  '23514',
  null,
  'a too-short message is rejected'
);

select throws_ok(
  $$select public.submit_contact_report('other', 200::smallint, null, null, 'Valid length message here.', null, 'hash-b')$$,
  '23514',
  null,
  'an out-of-range surah is rejected'
);

select throws_ok(
  $$select public.submit_contact_report('other', null, null, null, 'Valid length message here.', 'not-an-email', 'hash-b')$$,
  '23514',
  null,
  'a malformed reply email is rejected'
);

-- Per-client cap: hash-a already has one submission; four more are allowed and the sixth is refused.
select lives_ok(
  $$select public.submit_contact_report('bug', null, null, null, 'Second submission for the same client.', null, 'hash-a'),
           public.submit_contact_report('bug', null, null, null, 'Third submission for the same client.', null, 'hash-a'),
           public.submit_contact_report('bug', null, null, null, 'Fourth submission for the same client.', null, 'hash-a'),
           public.submit_contact_report('bug', null, null, null, 'Fifth submission for the same client.', null, 'hash-a')$$,
  'a client can submit up to the hourly cap'
);

select throws_ok(
  $$select public.submit_contact_report('bug', null, null, null, 'Sixth submission for the same client.', null, 'hash-a')$$,
  'P0001',
  'rate_limited',
  'a client over the hourly cap is rate limited'
);

reset role;
set local role authenticated;

select throws_ok(
  $$select count(*) from public.contact_reports$$,
  '42501',
  null,
  'signed-in users cannot read submissions either'
);

select * from finish();

rollback;
