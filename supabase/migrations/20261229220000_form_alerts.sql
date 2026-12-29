-- Email alerts for yard sign requests and event RSVPs, the same way "signups" works:
-- an insert trigger asks the form-alert edge function to email the campaign mailbox.
alter table public.yard_sign_requests add column alerted_at timestamptz;
alter table public.event_rsvps add column alerted_at timestamptz;
comment on column public.yard_sign_requests.alerted_at is 'When the new-request email alert was sent (null = not yet sent)';
comment on column public.event_rsvps.alerted_at is 'When the new-RSVP email alert was sent (null = not yet sent)';
-- Rows from before alerts existed (preview tests) are not emailed.
update public.yard_sign_requests set alerted_at = now() where alerted_at is null;
update public.event_rsvps set alerted_at = now() where alerted_at is null;

create or replace function public.notify_form_alert()
returns trigger
language plpgsql
security definer
set search_path to ''
as $$
begin
  perform net.http_post(
    url := 'https://ytrxgdrslnlcdjvzuvhf.supabase.co/functions/v1/form-alert',
    body := jsonb_build_object('table', tg_table_name, 'id', new.id),
    headers := '{"Content-Type": "application/json"}'::jsonb,
    timeout_milliseconds := 10000
  );
  return new;
end;
$$;
revoke execute on function public.notify_form_alert() from public, anon, authenticated;

create trigger yard_sign_requests_email_alert after insert on public.yard_sign_requests
  for each row execute function public.notify_form_alert();
create trigger event_rsvps_email_alert after insert on public.event_rsvps
  for each row execute function public.notify_form_alert();
