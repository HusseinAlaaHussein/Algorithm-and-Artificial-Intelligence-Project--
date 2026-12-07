-- Private storage for food donation photos. Run once in the Supabase SQL Editor.
-- Images can be viewed by signed-in project users; only a user can upload to their own folder.
ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS photo_path text;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'donation-images',
  'donation-images',
  false,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS donation_images_read_authenticated ON storage.objects;
CREATE POLICY donation_images_read_authenticated
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'donation-images');

DROP POLICY IF EXISTS donation_images_insert_own_folder ON storage.objects;
CREATE POLICY donation_images_insert_own_folder
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'donation-images'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );

DROP POLICY IF EXISTS donation_images_delete_own_folder ON storage.objects;
CREATE POLICY donation_images_delete_own_folder
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'donation-images'
    AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  );
