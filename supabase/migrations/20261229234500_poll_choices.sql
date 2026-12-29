-- Broad but Covington-specific poll choices from the campaign's own issue language (Matt, Dec 29, 2026).
-- Applied to Supabase project "inman-campaign" (ytrxgdrslnlcdjvzuvhf). No votes existed yet.
alter table public.issue_votes drop constraint issue_votes_issue_check;
alter table public.issue_votes add constraint issue_votes_issue_check check (
  issue in ('drainage', 'roads', 'safety', 'economy', 'parks', 'services')
);

create or replace function public.issue_poll_results()
returns table (issue text, percent integer)
language sql
stable
security definer
set search_path to ''
as $$
  with options(issue) as (
    values ('drainage'), ('roads'), ('safety'), ('economy'), ('parks'), ('services')
  ),
  totals as (select count(*)::numeric as n from public.issue_votes)
  select o.issue,
         case when t.n = 0 then 0
              else round(100 * (select count(*) from public.issue_votes v where v.issue = o.issue) / t.n)::integer
         end
  from options o cross join totals t;
$$;
revoke execute on function public.issue_poll_results() from public;
grant execute on function public.issue_poll_results() to anon, authenticated;
