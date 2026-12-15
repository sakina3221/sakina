# سكينة: يبني APK ويرفع الموقع تلقائيًا

1. سجّل في github.com، ثم New repository، الاسم sakina، اختر **Public** (ضروري لاستضافة الصفحة مجانًا).
2. ارفع كل محتويات هذا المجلد (Add file ← Upload files). مجلد `.github` مخفي: إن لم يرتفع،
   اعمل Add file ← Create new file، اسمه `.github/workflows/build.yml`، والصق محتوى الملف.
3. Settings ← Pages ← Source: اختر **GitHub Actions**.
4. تبويب Actions ← "Build APK and publish site" ← Run workflow. انتظر ✓ خضراء (5 إلى 12 دقيقة).
5. رابط موقعك: https://اسم_حسابك.github.io/sakina/  (يظهر أيضًا في نتيجة التشغيل).
6. على شاشة الأندرويد: افتح المتصفح، اكتب الرابط، اضغط تنزيل APK، ثم تثبيت.
