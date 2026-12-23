-- Run this once in the Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.tasks (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  description TEXT,
  priority    TEXT NOT NULL DEFAULT 'Medium' CHECK (priority IN ('Low', 'Medium', 'High')),
  due_date    DATE,
  status      TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Done')),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- RLS stays on with no public policies, so only the backend's secret key can use this table.
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.tasks TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.tasks_id_seq TO service_role;
