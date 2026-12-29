-- Voter tools for jimmyinmanformayor.com: yard sign requests, events and event RSVPs.
-- Applied to Supabase project "inman-campaign" (ytrxgdrslnlcdjvzuvhf) on Dec 29, 2026.
--
-- Same rule as the existing "signups" table: the website (anon role, publishable key) can ADD
-- rows but can never read, change or delete them. Only published events can be read publicly.

-- Yard sign requests ---------------------------------------------------------------------------
create table public.yard_sign_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 200),
  street text not null check (char_length(street) between 3 and 300),
  zip text check (char_length(zip) <= 10),
  neighborhood text check (char_length(neighborhood) <= 200),
  email text check (email is null or (char_length(email) between 3 and 320 and email like '%@%')),
  phone text check (char_length(phone) <= 40),
  notes text check (char_length(notes) <= 2000),
  -- The requester confirmed they own the property or have the owner's permission.
  permission_confirmed boolean not null check (permission_confirmed),
  status text not null default 'new' check (status in ('new', 'scheduled', 'placed', 'picked up', 'declined')),
  constraint yard_sign_contact check (email is not null or phone is not null)
);
comment on table public.yard_sign_requests is 'Yard sign requests from jimmyinmanformayor.com/yard-signs';

alter table public.yard_sign_requests enable row level security;
create policy "Website can add yard sign requests" on public.yard_sign_requests
  for insert to anon with check (status = 'new');

-- Events ---------------------------------------------------------------------------------------
create table public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  title text not null check (char_length(title) between 1 and 200),
  kind text not null default 'event'
    check (kind in ('block walk', 'forum', 'fundraiser', 'meet and greet', 'event')),
  starts_at timestamptz not null,
  ends_at timestamptz,
  location_name text check (char_length(location_name) <= 200),
  address text check (char_length(address) <= 300),
  description text check (char_length(description) <= 4000),
  rsvp_open boolean not null default true,
  -- Only published events show on the website.
  published boolean not null default false,
  -- Sample rows for previews. Delete before going live.
  is_sample boolean not null default false
);
comment on table public.events is 'Campaign events shown on jimmyinmanformayor.com/events (published rows only)';

alter table public.events enable row level security;
create policy "Anyone can see published events" on public.events
  for select to anon, authenticated using (published);

-- Event RSVPs ----------------------------------------------------------------------------------
create table public.event_rsvps (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  event_id bigint not null references public.events (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 200),
  email text check (email is null or (char_length(email) between 3 and 320 and email like '%@%')),
  phone text check (char_length(phone) <= 40),
  guests smallint not null default 0 check (guests between 0 and 10),
  note text check (char_length(note) <= 1000),
  constraint event_rsvp_contact check (email is not null or phone is not null)
);
comment on table public.event_rsvps is 'RSVPs for events on jimmyinmanformayor.com/events';
create index event_rsvps_event_id_idx on public.event_rsvps (event_id);

alter table public.event_rsvps enable row level security;
create policy "Website can RSVP to open events" on public.event_rsvps
  for insert to anon
  with check (exists (
    select 1 from public.events e where e.id = event_id and e.published and e.rsvp_open
  ));

-- The website never needs to change or remove rows.
revoke update, delete, truncate on public.yard_sign_requests, public.events, public.event_rsvps from anon, authenticated;
revoke insert on public.events from anon, authenticated;
