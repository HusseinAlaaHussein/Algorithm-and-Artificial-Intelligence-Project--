-- Add a separate, auto-incrementing numeric identifier for donations.
-- The existing text `id` values (for example ZD-...) remain unchanged.

ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS public_id bigint;

DO $$
DECLARE
  sequence_name text;
  highest_id bigint;
BEGIN
  -- Reuse the column's identity/serial sequence if it already has one.
  sequence_name := pg_get_serial_sequence('public.donations', 'public_id');

  IF sequence_name IS NULL THEN
    CREATE SEQUENCE IF NOT EXISTS public.donations_public_id_seq;
    ALTER SEQUENCE public.donations_public_id_seq
      OWNED BY public.donations.public_id;
    ALTER TABLE public.donations
      ALTER COLUMN public_id
      SET DEFAULT nextval('public.donations_public_id_seq'::regclass);
    sequence_name := 'public.donations_public_id_seq';
  END IF;

  -- Assign IDs to existing rows that do not have one yet.
  EXECUTE format(
    'UPDATE public.donations SET public_id = nextval(%L::regclass) WHERE public_id IS NULL',
    sequence_name
  );

  -- Continue after the highest existing ID for future donations.
  SELECT COALESCE(MAX(public_id), 0)
    INTO highest_id
    FROM public.donations;
  PERFORM setval(sequence_name::regclass, GREATEST(highest_id, 1), highest_id > 0);
END $$;

ALTER TABLE public.donations
  ALTER COLUMN public_id SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS donations_public_id_unique
  ON public.donations (public_id);
