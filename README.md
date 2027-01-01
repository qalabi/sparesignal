# SpareSignal — القطعة الميتة

صفحة واحدة تشتغل فعلًا: تكتب رقم قطعة، تفحصه في قاعدتَي إشعارات مصنّعين حيّتين، وترجّع الحالة والتواريخ والبديل المسمّى ورابط النشرة. عربي وإنجليزي. بلا اسم، بلا بريد، بلا بيع.

## الملفات

- `site/` — الموقع الجاهز للنشر. ثلاث ملفات فقط: `index.html`، `styles.css`، `app.js`. بلا بناء، بلا مكتبات، بلا خطوة تجميع.
- `src/` + `file.json` — نسخة React داخل عارض الملفات (النموذج الداخلي المتحقق منه).

## النشر على GitHub Pages

1. أنشئ repo جديد اسمه `sparesignal` (أو أي اسم).
2. ارفع **محتويات** مجلد `site/` في جذر الـrepo (index.html في الجذر).
3. Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`.
4. الرابط: `https://qalabi.github.io/sparesignal/`

بعد أول نشر: أضِف الرابط إلى sitemap الموقع إن وُجد، واترك `robots` مفتوحًا (الصفحة فيها `index, follow` أصلًا).

## المصادر

- EOSL.ai — `https://eosl.ai/api/v1/check` — عتاد تقنية المعلومات: ٣٠ مصنّعًا، ٤٩٦١ عائلة منتجات، وكل تاريخ وراه رابط نشرة المصنّع.
- Component Partner — `https://componentpartner.com/api/bom-check` — ٢٣٣٤ مكوّنًا إلكترونيًا، ١٥٣٣ منهم بتاريخ آخر شراء من إشعار مصنّع.

الصفحة تنادي المصدرين من متصفح الزائر مباشرة. كلاهما يسمح بذلك (`Access-Control-Allow-Origin: *`). لا يوجد خادم ولا مفتاح ولا تخزين.

## الحدود (لازم تظهر في أي كلام للمستخدم)

- EOSL.ai مجاني بلا مفتاح حتى ١ مارس ٢٠٢٧، وبعدها فحص القوائم يحتاج مفتاحًا. الحد ٥٠ فحصًا في اليوم لكل عنوان IP، و٢٥ رقمًا في الطلب الواحد.
- لا تغطية للأتمتة الصناعية (PLC/درايف/سيرفو) ولا لآلات التعبئة والتغليف والأغذية — لا توجد قاعدة إشعارات مفتوحة لهذه الفئات. الصفحة تكتب ذلك صراحة.
- لا أسعار، لا مخزون، لا جهات إعادة تصنيع، ولا دفع.

## قياس التغطية (٢٠ رقمًا حقيقيًا، ٣١ ديسمبر ٢٠٢٦)

| الفئة | الأرقام | رجع بنتيجة |
| --- | --- | --- |
| عتاد IT | ١٠ | ٩ |
| مكوّنات إلكترونية | ٥ | ٤ (واحدة منها «لا يوجد إشعار في الملف») |
| أتمتة صناعية | ٥ | ٠ |
| **الإجمالي** | **٢٠** | **١٣ (٦٥٪)** |

الأرقام التي فشلت محفوظة في تقرير الوكيل، ومنها `WS-C3560-48PS-S` و`LM358N` و`1756-L55` و`6ES7315-2AG10-0AB0`.

---

# SpareSignal (English)

One page that actually works: type a part number, it checks two live vendor-notice databases and returns status, dates, the named replacement and the bulletin behind it. English and Arabic. No payments, no storage, no personal details.

Deploy: upload the contents of `site/` to a new repo root, enable GitHub Pages on `main` / root.

Data: EOSL.ai (IT hardware, 30 vendors, 4,961 families) and Component Partner (2,334 electronic components). Both are queried from the visitor's browser; both send `Access-Control-Allow-Origin: *`. EOSL.ai is free without a key until 1 March 2027 and allows 50 checks a day per address, 25 part numbers per request.

Measured coverage on 20 real part numbers (31 Dec 2026): IT hardware 9/10, electronic components 4/5, industrial automation 0/5, overall 13/20 (65%).
