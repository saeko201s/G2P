/**
 * إعدادات الموقع في مكان واحد.
 *
 * روابط المتاجر والبريد تتغيّر مرة أو مرتين بالعمر، لكن مذكورة في عشر
 * أماكن. جمعها هنا يعني تعديل سطر واحد بدل مطاردتها بالصفحات.
 */

export const SITE = {
  name: 'G2P',
  tagline: 'PLAY MORE. PAY LESS.',
  description:
    'G2P سوق رقمي عراقي للبطاقات والخدمات الرقمية: قارن عروض تجار موثوقين، ادفع من محفظتك، ومبلغك محجوز في الضمان حتى تستلم.',

  // ⚠️ بدّل هذين الرابطين بعد نشر التطبيق. اتركهما '#' ويظهر شارة «قريباً».
  appStoreUrl: '#',
  playStoreUrl: '#',

  // بريد الدعم الرسمي — Apple و Google يطلبانه ظاهراً على الموقع.
  supportEmail: 'chnnel.mahmied@gmail.com',
  // نفس البريد يستقبل طلبات الخصوصية وحذف البيانات. افصله ببريد مستقل
  // إذا صار عندك فريق يتولّاها.
  privacyEmail: 'chnnel.mahmied@gmail.com',

  // النطاق المنشور. بلا شرطة مائلة في النهاية: تُضاف في sitemap لكل مسار،
  // ووجودها هنا يولّد روابط بشرطتين.
  url: 'https://g2-p.vercel.app',

  country: 'العراق',
  lastUpdated: '1 أغسطس 2026',
};

/**
 * قنوات التواصل الرسمية.
 *
 * رقم الواتساب يُكتب دولياً بلا صفر ولا علامة +: العراق 964 والرقم
 * 07731650096 يصير 9647731650096. رابط wa.me لا يقبل غير هذه الصيغة.
 */
export const CHANNELS = [
  {
    id: 'whatsapp',
    label: 'واتساب',
    value: '0773 165 0096',
    href: 'https://wa.me/9647731650096',
    note: 'الأسرع للرد على استفسارات الحساب والشحن.',
    color: '#25D366',
  },
  {
    id: 'telegram',
    label: 'تيليغرام',
    value: '@OxX_xX',
    href: 'https://t.me/OxX_xX',
    note: 'للمراسلة وإرسال لقطات الشاشة والإشعارات.',
    color: '#2AABEE',
  },
  {
    id: 'instagram',
    label: 'إنستغرام',
    value: '@g2p_16',
    href: 'https://www.instagram.com/g2p_16',
    note: 'الحساب الرسمي: العروض والإعلانات والجديد.',
    color: '#E1306C',
  },
];

export const NAV_LINKS = [
  { href: '/#features', label: 'المزايا' },
  { href: '/#how', label: 'كيف يعمل' },
  { href: '/#merchants', label: 'للتجار' },
  { href: '/#security', label: 'الضمان' },
  { href: '/about/', label: 'حول G2P' },
  { href: '/support/', label: 'الدعم' },
];
