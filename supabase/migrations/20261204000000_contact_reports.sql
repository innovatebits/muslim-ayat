-- Contact and "report an error" submissions.
--
-- Access model: nobody reads or writes this table directly. The table has RLS enabled with no policies
-- and every table privilege is revoked from anon and authenticated. Anonymous visitors can only call
-- public.submit_contact_report(), which validates input and applies flood limits. Reading submissions is
-- an operator task done through the Supabase dashboard or the service role.
--
-- Rollback:
--   drop function if exists public.submit_contact_report(text, smallint, smallint, text, text, text, text);
--   drop table if exists public.contact_reports;

create table public.contact_reports (
  id uuid primary key default gen_random_uuid(),
  category text not null
    check (category in ('quran-text', 'translation', 'audio', 'content-rights', 'bug', 'other')),
  surah_number smallint check (surah_number between 1 and 114),
  ayah_number smallint check (ayah_number between 1 and 286),
  edition text check (edition is null or char_length(edition) <= 120),
  message text not null check (char_length(message) between 10 and 4000),
  reply_email text check (reply_email is null or (char_length(reply_email) <= 254 and reply_email like '%_@_%.__%')),
  client_hash text check (client_hash is null or char_length(client_hash) <= 128),
  status text not null default 'new' check (status in ('new', 'triaged', 'closed')),
  created_at timestamptz not null default now()
);

create index contact_reports_created_at_idx on public.contact_reports (created_at desc);
create index contact_reports_client_hash_idx on public.contact_reports (client_hash, created_at desc);

alter table public.contact_reports enable row level security;
revoke all on table public.contact_reports from anon, authenticated;

create function public.submit_contact_report(
  p_category text,
  p_surah_number smallint,
  p_ayah_number smallint,
  p_edition text,
  p_message text,
  p_reply_email text,
  p_client_hash text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Global flood cap: bounds the damage if the endpoint is called directly with the public anon key.
  if (select count(*) from public.contact_reports where created_at > now() - interval '1 hour') >= 100 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  -- Best-effort per-client cap using a salted hash supplied by the application server.
  if p_client_hash is not null
    and (select count(*) from public.contact_reports
         where client_hash = p_client_hash and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  insert into public.contact_reports
    (category, surah_number, ayah_number, edition, message, reply_email, client_hash)
  values
    (p_category, p_surah_number, p_ayah_number, nullif(btrim(p_edition), ''), btrim(p_message),
     nullif(btrim(p_reply_email), ''), p_client_hash);
end;
$$;

revoke all on function public.submit_contact_report(text, smallint, smallint, text, text, text, text) from public;
grant execute on function public.submit_contact_report(text, smallint, smallint, text, text, text, text)
  to anon, authenticated;
