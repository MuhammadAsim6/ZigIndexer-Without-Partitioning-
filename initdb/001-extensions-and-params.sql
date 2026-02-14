-- 001-extensions-and-params.sql
-- Runs automatically on first cluster init.

CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS btree_gin;
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Optional tuning
DO $$ BEGIN
  PERFORM current_setting('shared_buffers');
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'Skipping ALTER SYSTEM due to permissions.';
END $$;
