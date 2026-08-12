# موقع G2P

الموقع الرسمي لتطبيق G2P: تعريف بالتطبيق وطريقة عمله، وكل الوثائق القانونية التي يطلبها
Apple App Store و Google Play قبل الموافقة على النشر.

مبني بـ **Next.js 15 (App Router)** بـ JavaScript و CSS خالص — بلا Tailwind ولا مكتبة
مكوّنات ولا مكتبة أيقونات. كل الحزمة ثلاث تبعيات: `next` و `react` و `react-dom`.

## التشغيل

```bash
cd website
npm install
npm run dev
```

ثم افتح <http://localhost:3000>.

## البناء والنشر

```bash
npm run build
```

الإعداد `output: 'export'` في `next.config.mjs` ينتج مجلد `out/` صفحاتٍ ثابتة تُرفع كما هي على
أي استضافة: Vercel، Netlify، Cloudflare Pages، أو استضافة عادية بـ cPanel. ارفع **محتويات**
`out/` إلى جذر الموقع (`public_html` مثلاً). إذا نشرت على Vercel وتريد الميزات الديناميكية،
احذف سطري `output` و `images` من الملف.

### ⛔ لا تفتح `out/index.html` بالنقر المزدوج

الموقع صفحات متعددة، والروابط فيه مطلقة (`/about/`, `/privacy/`). فتح الملف بالنقر المزدوج
يفتحه ببروتوكول `file://`، فيصير الرابط `file:///about/` ويطلع خطأ — تشتغل روابط الأقسام
داخل الصفحة الواحدة (`#features`) وتفشل كل روابط الصفحات الأخرى. هذا سلوك المتصفح لا خلل في
الموقع، وينتهي فور رفعه على أي استضافة.

لمعاينة المجلد المُصدَّر محلياً كما سيظهر على الاستضافة:

```bash
npm run preview
```

يشغّل خادماً محلياً على <http://localhost:4000> يقدّم `out/` عبر HTTP. بلا أي تبعية إضافية —
`node` وحده.

## ⚠️ قبل النشر — بدّل هذه القيم

كلها في ملف واحد: **`lib/site.js`**

| الحقل | ماذا تضع |
|---|---|
| `appStoreUrl` | رابط التطبيق في App Store. ما دام `'#'` يظهر على الزر شارة «قريباً» |
| `playStoreUrl` | رابط التطبيق في Google Play |
| `url` | نطاق الموقع (يُستخدم في sitemap و Open Graph). حالياً `https://g2-p.vercel.app` |
| `lastUpdated` | تاريخ آخر تحديث للسياسات، يظهر أعلى كل وثيقة |

قنوات التواصل (واتساب، تيليغرام، إنستغرام) في مصفوفة `CHANNELS` بنفس الملف، وتظهر تلقائياً
في صفحة الدعم وفي الفوتر. رقم الواتساب يُكتب في `href` بصيغة دولية بلا صفر ولا `+`
(`9647731650096` للرقم `07731650096`) — أي صيغة أخرى يرفضها `wa.me`.

## الروابط التي تحتاجها في لوحة المتجرين

انسخها كما هي إلى App Store Connect و Google Play Console:

- **Privacy Policy** (إلزامي في المتجرين): <https://g2-p.vercel.app/privacy/>
- **Terms of Use / EULA**: <https://g2-p.vercel.app/terms/>
- **Account Deletion URL** (إلزامي في Google Play): <https://g2-p.vercel.app/delete-account/>
- **Support URL** (إلزامي في App Store): <https://g2-p.vercel.app/support/>
- **Marketing URL** (اختياري): <https://g2-p.vercel.app/>

نطاق `vercel.app` الفرعي مقبول عند المتجرين: كلاهما يشترط رابطاً عاماً يفتح فعلاً، لا نطاقاً
مملوكاً. بدّل `url` في `lib/site.js` و `website_url` في `app_config` إذا اشتريت نطاقاً لاحقاً.

## بنية المشروع

```
app/
  layout.js            الهيكل العام، الخطوط، الميتاداتا
  page.js              الصفحة الرئيسية
  about/               حول G2P وطريقة العمل بالتفصيل
  privacy/  terms/  warranty/  wallet/  safety/  support/
  delete-account/      صفحة حذف الحساب (شرط Google Play)
  sitemap.js  robots.js  not-found.js
components/
  Nav.js  Footer.js  Logo.js  Icons.js
  StoreButtons.js      أزرار App Store و Google Play
  DocPage.js           قالب موحّد لكل وثيقة قانونية
  Reveal.js            ظهور تدريجي عند التمرير
lib/
  site.js              ⚠️ إعدادات الموقع — عدّلها قبل النشر
  legal.js             نصوص الوثائق القانونية
```

## تنبيه مهم: تطابق النصوص مع التطبيق

نصوص الوثائق في `lib/legal.js` منقولة حرفياً من
`lib/screens/app_information_screen.dart` داخل تطبيق Flutter. التطابق مقصود: مراجع المتجر
يقارن ما يقرأه في التطبيق بما يقرأه على الموقع، وأي اختلاف بينهما يُقرأ كتناقض في السياسة.

الأقسام الموسومة بـ `web: true` مضافة للموقع فقط، وتغطي ما يطلبه المتجران صراحةً ولا مكان له
داخل التطبيق (تصنيف البيانات، معالجو البيانات، الأطفال، حذف الحساب من خارج التطبيق).

**عند تعديل أي فقرة موجودة في الطرفين: عدّلها في الملفين معاً.**
