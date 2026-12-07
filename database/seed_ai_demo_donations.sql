-- 24 clearly labelled AI test donations. Some are available; statuses and expiry times vary.
-- This inserts alongside existing records and never deletes or edits them.
WITH restaurant AS (
  SELECT id, organization_name
  FROM public.profiles
  WHERE organization_name = 'خير زمان'
    AND role = 'restaurant'
), samples(id, title, category, quantity, unit, region, address, expiry_delta, status, emoji, tone, lat, lng) AS (
  VALUES
  ('ZD-AI-TEST-0001','اختبار AI - وجبات دجاج وأرز','وجبات جاهزة',20,'وجبة','قنا - مدينة قنا','قنا، شارع ٢٦ يوليو', interval '10 hours','available','🍱','',26.1550,32.7160),
  ('ZD-AI-TEST-0002','اختبار AI - وجبات خضار','وجبات جاهزة',12,'وجبة','قنا - نجع حمادي','نجع حمادي، شارع التحرير', interval '36 hours','available','🍛','green',26.0500,32.2400),
  ('ZD-AI-TEST-0003','اختبار AI - ساندوتشات','وجبات جاهزة',30,'وجبة','قنا - قوص','قوص، شارع المحطة', interval '20 hours','review','🥪','',25.9150,32.7600),
  ('ZD-AI-TEST-0004','اختبار AI - وجبة أرز ودجاج منتهية','وجبات جاهزة',8,'وجبة','قنا - نقادة','نقادة، شارع السوق', interval '-8 hours','available','🍲','',25.9010,32.7200),
  ('ZD-AI-TEST-0005','اختبار AI - وجبات مرفوضة','وجبات جاهزة',15,'وجبة','قنا - مدينة قنا','قنا، شارع الجبلاو', interval '18 hours','rejected','🍲','',26.1580,32.7200),
  ('ZD-AI-TEST-0006','اختبار AI - وجبات محجوزة','وجبات جاهزة',10,'وجبة','قنا - نجع حمادي','نجع حمادي، شارع المحطة', interval '4 hours','reserved','🍱','',26.0520,32.2430),
  ('ZD-AI-TEST-0007','اختبار AI - خبز بلدي','مخبوزات',45,'قطعة','قنا - مدينة قنا','قنا، شارع مصطفى كامل', interval '5 hours','available','🫓','',26.1540,32.7180),
  ('ZD-AI-TEST-0008','اختبار AI - فطائر جبن','مخبوزات',18,'قطعة','قنا - قوص','قوص، شارع الجمهورية', interval '30 hours','available','🥐','',25.9170,32.7620),
  ('ZD-AI-TEST-0009','اختبار AI - صناديق مخبوزات','مخبوزات',6,'صندوق','قنا - نقادة','نقادة، شارع المركز', interval '48 hours','review','🥯','',25.9040,32.7240),
  ('ZD-AI-TEST-0010','اختبار AI - كعك منتهي','مخبوزات',22,'قطعة','قنا - مدينة قنا','قنا، شارع المحطة', interval '-3 hours','available','🍪','',26.1520,32.7140),
  ('ZD-AI-TEST-0011','اختبار AI - طماطم وخيار','خضروات وفاكهة',12,'كيلو','قنا - نجع حمادي','نجع حمادي، القمانة', interval '6 hours','available','🥬','green',26.0158,32.2400),
  ('ZD-AI-TEST-0012','اختبار AI - تفاح وبرتقال','خضروات وفاكهة',8,'كيلو','قنا - مدينة قنا','قنا، شارع بورسعيد', interval '72 hours','available','🍎','green',26.1560,32.7190),
  ('ZD-AI-TEST-0013','اختبار AI - صناديق بطاطس','خضروات وفاكهة',5,'صندوق','قنا - قوص','قوص، منطقة السوق', interval '24 hours','review','🥔','green',25.9120,32.7580),
  ('ZD-AI-TEST-0014','اختبار AI - خضار مرفوض','خضروات وفاكهة',9,'كيلو','قنا - نقادة','نقادة، قرية دنفيق', interval '12 hours','rejected','🥦','green',25.8890,32.7100),
  ('ZD-AI-TEST-0015','اختبار AI - فاكهة محجوزة','خضروات وفاكهة',7,'كيلو','قنا - مدينة قنا','قنا، شارع الجامعة', interval '16 hours','reserved','🍊','green',26.1650,32.7250),
  ('ZD-AI-TEST-0016','اختبار AI - علب فاصوليا','معلبات ومواد جافة',30,'علبة','قنا - مدينة قنا','قنا، شارع المنشية', interval '168 hours','available','🥫','lilac',26.1510,32.7110),
  ('ZD-AI-TEST-0017','اختبار AI - أرز معبأ','معلبات ومواد جافة',25,'كيلو','قنا - نجع حمادي','نجع حمادي، أولاد نجم', interval '96 hours','available','🍚','lilac',26.0870,32.2400),
  ('ZD-AI-TEST-0018','اختبار AI - عصائر','معلبات ومواد جافة',16,'علبة','قنا - قوص','قوص، شارع النيل', interval '24 hours','review','🧃','lilac',25.9100,32.7650),
  ('ZD-AI-TEST-0019','اختبار AI - بسكويت منتهي','معلبات ومواد جافة',40,'عبوة','قنا - نقادة','نقادة، قرية الخطارة', interval '-12 hours','available','🍪','lilac',25.9130,32.7300),
  ('ZD-AI-TEST-0020','اختبار AI - مكرونة مسلمة','معلبات ومواد جافة',14,'كيلو','قنا - مدينة قنا','قنا، شارع السبعين', interval '24 hours','delivered','🍝','lilac',26.1600,32.7120),
  ('ZD-AI-TEST-0021','اختبار AI - وجبات قديمة','وجبات جاهزة',6,'وجبة','قنا - نجع حمادي','نجع حمادي، بهجورة', interval '-24 hours','available','🍲','',26.0586,32.2450),
  ('ZD-AI-TEST-0022','اختبار AI - عيش فينو','مخبوزات',35,'قطعة','قنا - نقادة','نقادة، قرية البحري قمولا', interval '18 hours','available','🥖','',25.8368,32.7100),
  ('ZD-AI-TEST-0023','اختبار AI - موز','خضروات وفاكهة',11,'كيلو','قنا - قوص','قوص، قرية جراجوس', interval '20 hours','available','🍌','green',25.8720,32.7400),
  ('ZD-AI-TEST-0024','اختبار AI - حبوب جافة','معلبات ومواد جافة',9,'صندوق','قنا - مدينة قنا','قنا، منطقة المعنا', interval '40 hours','available','📦','lilac',26.1490,32.7300)
)
INSERT INTO public.donations (
  id, title, category, quantity, unit, restaurant_user_id, restaurant_name,
  region, address, pickup, expires_at, notes, status, emoji, tone,
  pickup_latitude, pickup_longitude
)
SELECT s.id, s.title, s.category, s.quantity, s.unit, r.id, r.organization_name,
  s.region, s.address, 'خلال ساعتين من قبول التبرع', now() + s.expiry_delta,
  'بيانات تجريبية لاختبار التوصية فقط؛ ليست عرض طعام حقيقي.', s.status, s.emoji, s.tone,
  s.lat, s.lng
FROM samples s CROSS JOIN restaurant r
ON CONFLICT (id) DO NOTHING;

