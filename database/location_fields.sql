-- Optional location columns for donation pickup points and charity profiles.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS address text,
  ADD COLUMN IF NOT EXISTS latitude double precision,
  ADD COLUMN IF NOT EXISTS longitude double precision;

ALTER TABLE public.donations
  ADD COLUMN IF NOT EXISTS pickup_latitude double precision,
  ADD COLUMN IF NOT EXISTS pickup_longitude double precision;

-- Let a signed-in charity edit only its own location fields.
-- The column-level grant prevents changing role, verification, or other profile data.
GRANT UPDATE (address, latitude, longitude)
  ON TABLE public.profiles TO authenticated;

DROP POLICY IF EXISTS profiles_charity_update_own_location ON public.profiles;
CREATE POLICY profiles_charity_update_own_location
  ON public.profiles
  FOR UPDATE TO authenticated
  USING (id = (SELECT auth.uid()) AND role = 'charity')
  WITH CHECK (id = (SELECT auth.uid()) AND role = 'charity');

-- Let a restaurant correct only the pickup coordinates of its own donations.
GRANT UPDATE (pickup_latitude, pickup_longitude)
  ON TABLE public.donations TO authenticated;

DROP POLICY IF EXISTS donations_restaurant_update_own_pickup_location ON public.donations;
CREATE POLICY donations_restaurant_update_own_pickup_location
  ON public.donations
  FOR UPDATE TO authenticated
  USING (restaurant_user_id = (SELECT auth.uid()))
  WITH CHECK (restaurant_user_id = (SELECT auth.uid()));

-- Backfill pickup locations for every donation that already has a pickup request.
-- Coordinates are approximate place centers for the educational Qena route graph.
-- If an address does not name a recognized locality, use central Qena as a visible
-- fallback instead of leaving the accepted request without either map endpoint.
WITH donation_places AS (
  SELECT d.id,
    lower(coalesce(d.address, '') || ' ' || coalesce(d.region, '')) AS place_text,
    d.pickup_latitude AS old_lat,
    d.pickup_longitude AS old_lng
  FROM public.donations d
  WHERE EXISTS (
    SELECT 1 FROM public.requests r WHERE r.donation_id = d.id
  )
), mapped AS (
  SELECT id,
    CASE
      WHEN place_text LIKE '%القمان%' OR place_text LIKE '%القمامة%' THEN 26.015821
      WHEN place_text LIKE '%اولاد نجم%' OR place_text LIKE '%أولاد نجم%' THEN 26.087009
      WHEN place_text LIKE '%بهجور%' THEN 26.058600
      WHEN place_text LIKE '%الرزق%' THEN 26.118747
      WHEN place_text LIKE '%القارة%' THEN 26.080641
      WHEN place_text LIKE '%السليمات%' THEN 26.116667
      WHEN place_text LIKE '%الحلفاية قبلي%' OR place_text LIKE '%الحلفايه قبلي%' THEN 26.054866
      WHEN place_text LIKE '%الحلفاية بحري%' OR place_text LIKE '%الحلفايه بحري%' THEN 26.028082
      WHEN place_text LIKE '%سلامية%' OR place_text LIKE '%سلاميه%' THEN 26.082710
      WHEN place_text LIKE '%الغواشة%' OR place_text LIKE '%الغواشه%' THEN 26.177601
      WHEN place_text LIKE '%البراهمة%' OR place_text LIKE '%البراهمه%' THEN 26.014308
      WHEN place_text LIKE '%البلاص%' THEN 26.020152
      WHEN place_text LIKE '%الأشراف القبلية%' OR place_text LIKE '%الاشراف القبليه%' THEN 26.111221
      WHEN place_text LIKE '%الأشراف الغربية%' OR place_text LIKE '%الاشراف الغربيه%' THEN 26.095999
      WHEN place_text LIKE '%جراجوس%' THEN 25.871979
      WHEN place_text LIKE '%الحراجية%' OR place_text LIKE '%الحراجيه%' THEN 25.946390
      WHEN place_text LIKE '%الشعراني%' OR place_text LIKE '%الشعرانى%' THEN 25.896328
      WHEN place_text LIKE '%الحلة%' OR place_text LIKE '%الحله%' THEN 25.906946
      WHEN place_text LIKE '%البحري قمولا%' OR place_text LIKE '%البحرى قمولا%' THEN 25.836798
      WHEN place_text LIKE '%طوخ%' THEN 25.934080
      WHEN place_text LIKE '%نقادة%' OR place_text LIKE '%نقاده%' THEN 25.901067
      WHEN place_text LIKE '%قوص%' THEN 25.915440
      WHEN place_text LIKE '%قفط%' THEN 25.998450
      WHEN place_text LIKE '%قنا الجديدة%' OR place_text LIKE '%قنا الجديده%' THEN 26.235000
      WHEN place_text LIKE '%دندرة%' OR place_text LIKE '%دندره%' THEN 26.169000
      WHEN place_text LIKE '%دشنا%' THEN 26.119100
      WHEN place_text LIKE '%الوقف%' THEN 26.086570
      WHEN place_text LIKE '%فرشوط%' THEN 26.054200
      WHEN place_text LIKE '%أبو تشت%' OR place_text LIKE '%ابو تشت%' THEN 26.120393
      WHEN place_text LIKE '%نجع حمادي%' OR place_text LIKE '%نجع حمادى%' THEN 26.049490
      WHEN place_text LIKE '%جامعة%' OR place_text LIKE '%الجامعه%' THEN 26.192100
      WHEN place_text LIKE '%محطة%' OR place_text LIKE '%المحطة%' THEN 26.162590
      WHEN place_text LIKE '%بورسعيد%' THEN 26.157000
      WHEN place_text LIKE '%الجمهورية%' OR place_text LIKE '%الجمهوريه%' THEN 26.170500
      WHEN place_text LIKE '%قنا%' THEN 26.170000
      ELSE 26.170000
    END AS new_lat,
    CASE
      WHEN place_text LIKE '%القمان%' OR place_text LIKE '%القمامة%' THEN 32.239945
      WHEN place_text LIKE '%اولاد نجم%' OR place_text LIKE '%أولاد نجم%' THEN 32.206299
      WHEN place_text LIKE '%بهجور%' THEN 32.210657
      WHEN place_text LIKE '%الرزق%' THEN 32.145906
      WHEN place_text LIKE '%القارة%' THEN 32.059960
      WHEN place_text LIKE '%السليمات%' THEN 32.100000
      WHEN place_text LIKE '%الحلفاية قبلي%' OR place_text LIKE '%الحلفايه قبلي%' THEN 32.381552
      WHEN place_text LIKE '%الحلفاية بحري%' OR place_text LIKE '%الحلفايه بحري%' THEN 32.368432
      WHEN place_text LIKE '%سلامية%' OR place_text LIKE '%سلاميه%' THEN 32.259176
      WHEN place_text LIKE '%الغواشة%' OR place_text LIKE '%الغواشه%' THEN 32.578745
      WHEN place_text LIKE '%البراهمة%' OR place_text LIKE '%البراهمه%' THEN 32.797660
      WHEN place_text LIKE '%البلاص%' THEN 32.766256
      WHEN place_text LIKE '%الأشراف القبلية%' OR place_text LIKE '%الاشراف القبليه%' THEN 32.763106
      WHEN place_text LIKE '%الأشراف الغربية%' OR place_text LIKE '%الاشراف الغربيه%' THEN 32.768771
      WHEN place_text LIKE '%جراجوس%' THEN 32.755853
      WHEN place_text LIKE '%الحراجية%' OR place_text LIKE '%الحراجيه%' THEN 32.776110
      WHEN place_text LIKE '%الشعراني%' OR place_text LIKE '%الشعرانى%' THEN 32.743424
      WHEN place_text LIKE '%الحلة%' OR place_text LIKE '%الحله%' THEN 32.739429
      WHEN place_text LIKE '%البحري قمولا%' OR place_text LIKE '%البحرى قمولا%' THEN 32.731985
      WHEN place_text LIKE '%طوخ%' THEN 32.741013
      WHEN place_text LIKE '%نقادة%' OR place_text LIKE '%نقاده%' THEN 32.723920
      WHEN place_text LIKE '%قوص%' THEN 32.762870
      WHEN place_text LIKE '%قفط%' THEN 32.818077
      WHEN place_text LIKE '%قنا الجديدة%' OR place_text LIKE '%قنا الجديده%' THEN 32.740000
      WHEN place_text LIKE '%دندرة%' OR place_text LIKE '%دندره%' THEN 32.657100
      WHEN place_text LIKE '%دشنا%' THEN 32.463100
      WHEN place_text LIKE '%الوقف%' THEN 32.422650
      WHEN place_text LIKE '%فرشوط%' THEN 32.164900
      WHEN place_text LIKE '%أبو تشت%' OR place_text LIKE '%ابو تشت%' THEN 32.095431
      WHEN place_text LIKE '%نجع حمادي%' OR place_text LIKE '%نجع حمادى%' THEN 32.241420
      WHEN place_text LIKE '%جامعة%' OR place_text LIKE '%الجامعه%' THEN 32.745200
      WHEN place_text LIKE '%محطة%' OR place_text LIKE '%المحطة%' THEN 32.727120
      WHEN place_text LIKE '%بورسعيد%' THEN 32.729000
      WHEN place_text LIKE '%الجمهورية%' OR place_text LIKE '%الجمهوريه%' THEN 32.724000
      WHEN place_text LIKE '%قنا%' THEN 32.727220
      ELSE 32.727220
    END AS new_lng
  FROM donation_places
)
UPDATE public.donations d
SET pickup_latitude = mapped.new_lat,
    pickup_longitude = mapped.new_lng
FROM mapped
WHERE d.id = mapped.id;

-- Give each charity with existing requests a map endpoint as well, using its
-- saved address/region when possible and central Qena as the fallback.
WITH charity_places AS (
  SELECT p.id,
    lower(coalesce(p.address, '') || ' ' || coalesce(p.region, '')) AS place_text,
    p.latitude AS old_lat,
    p.longitude AS old_lng
  FROM public.profiles p
  WHERE p.role = 'charity'
    AND EXISTS (SELECT 1 FROM public.requests r WHERE r.charity_user_id = p.id)
), mapped AS (
  SELECT id,
    CASE
      WHEN place_text LIKE '%نقادة%' OR place_text LIKE '%نقاده%' THEN 25.901067
      WHEN place_text LIKE '%قوص%' THEN 25.915440
      WHEN place_text LIKE '%قفط%' THEN 25.998450
      WHEN place_text LIKE '%دشنا%' THEN 26.119100
      WHEN place_text LIKE '%الوقف%' THEN 26.086570
      WHEN place_text LIKE '%فرشوط%' THEN 26.054200
      WHEN place_text LIKE '%أبو تشت%' OR place_text LIKE '%ابو تشت%' THEN 26.120393
      WHEN place_text LIKE '%نجع حمادي%' OR place_text LIKE '%نجع حمادى%' THEN 26.049490
      WHEN place_text LIKE '%قنا%' THEN 26.170000
      ELSE 26.170000
    END AS new_lat,
    CASE
      WHEN place_text LIKE '%نقادة%' OR place_text LIKE '%نقاده%' THEN 32.723920
      WHEN place_text LIKE '%قوص%' THEN 32.762870
      WHEN place_text LIKE '%قفط%' THEN 32.818077
      WHEN place_text LIKE '%دشنا%' THEN 32.463100
      WHEN place_text LIKE '%الوقف%' THEN 32.422650
      WHEN place_text LIKE '%فرشوط%' THEN 32.164900
      WHEN place_text LIKE '%أبو تشت%' OR place_text LIKE '%ابو تشت%' THEN 32.095431
      WHEN place_text LIKE '%نجع حمادي%' OR place_text LIKE '%نجع حمادى%' THEN 32.241420
      WHEN place_text LIKE '%قنا%' THEN 32.727220
      ELSE 32.727220
    END AS new_lng
  FROM charity_places
)
UPDATE public.profiles p
SET latitude = mapped.new_lat,
    longitude = mapped.new_lng
FROM mapped
WHERE p.id = mapped.id;

-- Ask PostgREST to refresh its column cache after adding fields.
NOTIFY pgrst, 'reload schema';
