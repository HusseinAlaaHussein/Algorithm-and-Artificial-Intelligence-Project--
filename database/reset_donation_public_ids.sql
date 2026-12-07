-- Reset the separate numeric donation number to 1..N, then continue
-- automatically at N+1 for future donations. The text primary key `id`
-- is deliberately preserved because requests reference it.

BEGIN;

LOCK TABLE public.donations IN ACCESS EXCLUSIVE MODE;

ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS public_id bigint;

DO $$
DECLARE
  sequence_name text;
BEGIN
  sequence_name := pg_get_serial_sequence('public.donations', 'public_id');

  IF sequence_name IS NULL THEN
    CREATE SEQUENCE IF NOT EXISTS public.donations_public_id_seq;
    ALTER SEQUENCE public.donations_public_id_seq
      OWNED BY public.donations.public_id;
    ALTER TABLE public.donations
      ALTER COLUMN public_id
      SET DEFAULT nextval('public.donations_public_id_seq'::regclass);
  END IF;
END $$;

-- The unique constraint prevents changing old numbers directly to 1..N
-- because those values are still occupied during the update. The table is
-- locked above, so it is safe to remove the guard briefly and restore it
-- before the transaction commits.
ALTER TABLE public.donations
  DROP CONSTRAINT IF EXISTS donations_public_id_unique;
DROP INDEX IF EXISTS public.donations_public_id_unique;

-- Renumber all existing donations deterministically, starting from 1.
WITH numbered_donations AS (
  SELECT
    id,
    ROW_NUMBER() OVER (ORDER BY created_at NULLS FIRST, id) AS new_public_id
  FROM public.donations
)
UPDATE public.donations AS donation
SET public_id = numbered_donations.new_public_id
FROM numbered_donations
WHERE donation.id = numbered_donations.id;

DO $$
DECLARE
  sequence_name text;
  highest_id bigint;
BEGIN
  sequence_name := pg_get_serial_sequence('public.donations', 'public_id');
  SELECT COALESCE(MAX(public_id), 0)
    INTO highest_id
    FROM public.donations;
  PERFORM setval(sequence_name::regclass, GREATEST(highest_id, 1), highest_id > 0);
END $$;

ALTER TABLE public.donations
  ALTER COLUMN public_id SET NOT NULL;

ALTER TABLE public.donations
  ADD CONSTRAINT donations_public_id_unique UNIQUE (public_id);

COMMIT;
