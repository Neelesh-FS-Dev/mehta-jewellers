-- ============================================================================
-- Schedule the update-gold-rates Edge Function to run daily.
--
-- Run this ONCE in the Supabase SQL editor AFTER deploying the function.
-- Replace the two placeholders:
--   <PROJECT_REF>  → your project ref (e.g. ubbctesjoimqgfdxbdkm)
--   <CRON_SECRET>  → the same value you set with `supabase secrets set CRON_SECRET=...`
--
-- Prefer the no-code route? Use the dashboard: Integrations → Cron (or
-- Edge Functions → Schedules) and point a daily schedule at the function.
-- ============================================================================

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Remove any previous schedule with the same name (id-safe re-run).
select cron.unschedule(jobid)
from cron.job
where jobname = 'update-gold-rates-daily';

-- Run every day at 03:30 UTC (~09:00 IST). Adjust the cron expression as needed.
select cron.schedule(
  'update-gold-rates-daily',
  '30 3 * * *',
  $$
  select net.http_post(
    url     := 'https://<PROJECT_REF>.supabase.co/functions/v1/update-gold-rates',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-cron-secret', '<CRON_SECRET>'
    ),
    body    := '{}'::jsonb
  );
  $$
);

-- Inspect scheduled jobs:        select * from cron.job;
-- Inspect recent runs:           select * from cron.job_run_details order by start_time desc limit 10;
