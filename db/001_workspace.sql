CREATE TABLE IF NOT EXISTS financeos_workspaces (
  user_id text PRIMARY KEY,
  profile jsonb NOT NULL DEFAULT '{}',
  state jsonb NOT NULL,
  revision integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);
