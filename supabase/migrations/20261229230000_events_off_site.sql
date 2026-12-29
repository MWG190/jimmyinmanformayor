-- Matt removed the Events page from the site (Dec 29, 2026). The events and event_rsvps
-- tables stay in place, unused. RSVP email alerts and the preview's sample event are off.
drop trigger if exists event_rsvps_email_alert on public.event_rsvps;
update public.events set published = false where is_sample;
