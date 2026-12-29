-- "What matters most to you?" poll and the I'M INMAN supporter wall for jimmyinmanformayor.com.
-- Applied to Supabase project "inman-campaign" (ytrxgdrslnlcdjvzuvhf) on Dec 29, 2026.
--
-- Same rule as the other website tables: the website (anon role, publishable key) can only ADD rows.
-- It reads back only what the two functions at the bottom return: poll percentages, and the first
-- names and neighborhoods of supporters the campaign has approved.

-- Poll ------------------------------------------------------------------------------------------
create table public.issue_votes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  issue text not null check (issue in ('drainage', 'corridors', 'safety', 'neighborhoods', 'leading')),
  -- A random id the visitor's browser makes and keeps. One vote per browser; it identifies no one.
  voter_token uuid not null unique
);
comment on table public.issue_votes is 'Votes from the "What matters most to you?" poll on jimmyinmanformayor.com (one per browser)';

alter table public.issue_votes enable row level security;
create policy "Website can add poll votes" on public.issue_votes for insert to anon with check (true);

-- Supporter wall --------------------------------------------------------------------------------
create table public.supporters (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  first_name text not null check (char_length(btrim(first_name)) between 1 and 40),
  neighborhood text not null check (char_length(btrim(neighborhood)) between 2 and 60),
  -- The supporter ticked the box agreeing to show their first name and neighborhood on the website.
  consent_public boolean not null check (consent_public),
  -- New names wait for the campaign. Set approved to true in the Table Editor to show a name.
  approved boolean not null default false,
  approved_at timestamptz,
  alerted_at timestamptz
);
comment on table public.supporters is 'I''M INMAN supporter wall on jimmyinmanformayor.com. Only rows with approved = true are shown.';
comment on column public.supporters.approved is 'Set to true to show this first name and neighborhood on the website wall';

alter table public.supporters enable row level security;
create policy "Website can add supporters for approval" on public.supporters
  for insert to anon with check (not approved and approved_at is null and alerted_at is null);

-- Stamp approved_at when the campaign approves a name, so the wall shows the newest first.
create or replace function public.supporters_stamp_approval()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  if new.approved and not coalesce(old.approved, false) then
    new.approved_at := now();
  elsif not new.approved then
    new.approved_at := null;
  end if;
  return new;
end;
$$;
create trigger supporters_stamp_approval before update of approved on public.supporters
  for each row execute function public.supporters_stamp_approval();

-- Email the campaign about each new name, the same way yard sign requests are emailed.
create trigger supporters_email_alert after insert on public.supporters
  for each row execute function public.notify_form_alert();

-- The website never changes or removes rows, and never reads these tables directly.
revoke select, update, delete, truncate on public.issue_votes, public.supporters from anon, authenticated;

-- What the website may read ----------------------------------------------------------------------
-- Poll: percentage per issue (whole numbers) and nothing else. No counts, times or ids.
create or replace function public.issue_poll_results()
returns table (issue text, percent integer)
language sql
stable
security definer
set search_path to ''
as $$
  with options(issue) as (values ('drainage'), ('corridors'), ('safety'), ('neighborhoods'), ('leading')),
  totals as (select count(*)::numeric as n from public.issue_votes)
  select o.issue,
         case when t.n = 0 then 0
              else round(100 * (select count(*) from public.issue_votes v where v.issue = o.issue) / t.n)::integer
         end
  from options o cross join totals t;
$$;

-- Wall: approved first names and neighborhoods, newest first, plus how many there are.
create or replace function public.supporter_wall()
returns jsonb
language sql
stable
security definer
set search_path to ''
as $$
  select jsonb_build_object(
    'total', (select count(*) from public.supporters where approved),
    'names', coalesce((
      select jsonb_agg(jsonb_build_object('first_name', s.first_name, 'neighborhood', s.neighborhood))
      from (
        select first_name, neighborhood from public.supporters
        where approved order by approved_at desc nulls last, id desc limit 300
      ) s
    ), '[]'::jsonb)
  );
$$;

revoke execute on function public.issue_poll_results(), public.supporter_wall() from public;
grant execute on function public.issue_poll_results(), public.supporter_wall() to anon, authenticated;
revoke execute on function public.supporters_stamp_approval() from public, anon, authenticated;
