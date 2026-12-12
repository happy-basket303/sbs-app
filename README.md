# Happy Basket — خطوات التشغيل

## الملفات
- `index.html` التطبيق كله (الملف الأساسي)
- `sw.js` و `manifest.webmanifest` و `icon-*.png` عشان يشتغل أوفلاين ويتثبت على الموبايل
- `supabase-setup.sql` إعداد قاعدة البيانات والصلاحيات
- `.github/workflows/backup.yml` نسخ احتياطي يومي (يتحط في ريبو **خاص** منفصل — اقرأ الخطوة 7)

## التشغيل
1. **Supabase**: مشروع جديد بإيميل المشروع، منطقة Frankfurt. افتح SQL Editor، عدّل الإيميلات الـ3 في أول `supabase-setup.sql`، وشغّل الملف.
2. **دخول Google**: في Google Cloud Console اعمل OAuth Client من نوع Web، وحط في Authorized redirect URIs العنوان `https://<رقم-مشروعك>.supabase.co/auth/v1/callback`. انسخ الـ Client ID والـ Secret في Supabase ← Authentication ← Providers ← Google. وفي Authentication ← URL Configuration حط رابط GitHub Pages في Site URL و Redirect URLs.
3. **ربط التطبيق**: افتح `index.html` وفي أول الكود املأ `SUPABASE_URL` و `SUPABASE_ANON_KEY` (الـ anon key مش سري، لكن متحطش service_role هنا أبدًا).
4. **الاستضافة**: ريبو على GitHub (الكود بس، مفيش بيانات) وارفع `index.html` و `sw.js` و `manifest.webmanifest` و `icon-192.png` و `icon-512.png`. فعّل Settings ← Pages من فرع main.
5. **على كل جهاز**: افتح الرابط، اختار حرف مختلف للجهاز (A / B / C)، وادخل بحساب Google. على الآيفون: Share ← Add to Home Screen.
6. **أول استخدام**: الإعدادات ← الشركاء (النسب)، التصنيفات (مع كود)، الوحدات، الموردين. بعدين المخزون ← صنف جديد، وبعدها التوريد.
7. **النسخ الاحتياطي اليومي**: اعمل ريبو **خاص** منفصل، حط فيه `.github/workflows/backup.yml`، وفي Settings ← Secrets أضف `SUPABASE_URL` و `SUPABASE_SERVICE_KEY` (الـ service key بيتحط هناك بس). النسخة بتتحفظ 90 يوم كـ Artifact. ما تحطش الـ workflow في ريبو عام لأن الـ Artifacts هناك ممكن تتنزّل من أي حد.

بجانب ده، في الإعدادات ← "تصدير نسخة احتياطية" بتنزّل ملف JSON ممكن تستورده تاني.

## ملاحظات
- من غير ما تملأ الإعدادات في الخطوة 3، التطبيق بيشتغل **محليًا** على الجهاز ده بس (للتجربة).
- ساعة الجهاز لازم تكون أوتوماتيك.
- لو بيانات المتصفح اتمسحت قبل ما العمليات تتبعت، بتضيع — راقب عداد "معلقة" فوق.
