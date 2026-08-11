import Link from 'next/link';
import Reveal from '@/components/Reveal';
import StoreButtons from '@/components/StoreButtons';
import Logo, { Signature } from '@/components/Logo';
import { Icon } from '@/components/Icons';
import { DOCS } from '@/lib/legal';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'حول G2P',
  description:
    'من نحن، فكرة G2P، طريقة عمل التطبيق بالتفصيل، وما الذي يقدّمه للمستخدمين والتجار.',
};

const HOW_DETAIL = [
  {
    icon: 'layers',
    t: 'كتالوج موحّد، عروض متعددة',
    d: 'البطاقة الواحدة — «بلايستيشن 10$» مثلاً — لها بطاقة واحدة في الكتالوج، وتحتها عروض التجار كلهم. ما راح تلقى نفس المنتج مكرر عشر مرات بعشرة عناوين مختلفة، بل صفحة وحدة تقارن بيها.',
  },
  {
    icon: 'badge',
    t: 'التاجر يمرّ بمراجعة',
    d: 'من يريد يبيع يقدّم طلب تاجر ببيانات متجره وهويته. الإدارة تراجع وتقبل أو ترفض. وحتى بعد القبول، كل عرض جديد أو تعديل سعر يمر بمراجعة قبل ما يظهر للناس.',
  },
  {
    icon: 'wallet',
    t: 'محفظة داخلية بدل الدفع المتكرر',
    d: 'تشحن رصيدك مرة بتحويل تراجعه الإدارة، وبعدها تشتري من أي تاجر بضغطة. الرصيد قيمة شرائية داخل التطبيق، لا وديعة نقدية ولا حساب مصرفي.',
  },
  {
    icon: 'shield',
    t: 'ضمان بقرار لا بمؤقّت',
    d: 'مبلغ الطلب ينحجز لحظة الإرسال. لا يصل التاجر إلا بضغط المشتري «تم التسليم»، أو بقرار إداري موثق بعد مراجعة السجل. ما في تحرير تلقائي بمرور الوقت.',
  },
  {
    icon: 'chat',
    t: 'كل شي داخل الطلب',
    d: 'التسليم والتواصل والأدلة كلها داخل محادثة الطلب. هذا يخلّي أي نزاع قابلاً للفصل: الإدارة ترجع للسجل بدل ما تسمع روايتين متضاربتين.',
  },
  {
    icon: 'star',
    t: 'سمعة مبنية على مبيعات',
    d: 'التقييم ما ينكتب إلا من مشترٍ أكمل طلباً فعلياً. رتب التجار وترتيبهم في الواجهة يتأثران بأدائهم لا بدفعهم للإعلان — لأن ما في إعلانات أصلاً.',
  },
];

const AUDIENCE = [
  {
    t: 'للمشتري',
    items: [
      'مقارنة أسعار حقيقية لنفس المنتج',
      'ضمان يحجز مبلغك حتى تستلم',
      'محادثة موثّقة مع التاجر',
      'بلا إعلانات وبلا تتبّع إعلاني',
    ],
  },
  {
    t: 'للتاجر',
    items: [
      'واجهة احترافية بلا كلفة تسويق',
      'رتب تخفّض العمولة وتسرّع الصرف',
      'حماية من الطلبات الوهمية بالحجز',
      'لوحة تتابع المبيعات والمستحقات',
    ],
  },
];

export default function Page() {
  const doc = DOCS.about;
  return (
    <>
      <section className="doc-hero">
        <div className="container">
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Logo height={44} />
            <h1 className="doc-title">{doc.title}</h1>
            <p className="doc-intro" style={{ fontSize: 16.5 }}>
              {SITE.description}
            </p>
            <Signature size={13} />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="bento">
            {doc.sections.map((s, i) => (
              <Reveal key={s.title} className={`card${i < 2 ? ' wide' : ''}`} delay={i * 70}>
                <div className="icon-box">
                  <Icon.sparkle size={24} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              طريقة العمل بالتفصيل
            </span>
            <h2 className="h2">كيف يشتغل G2P من الداخل</h2>
            <p className="lead">
              ست قواعد تحكم كل شي داخل التطبيق، من عرض المنتج حتى وصول المبلغ للتاجر.
            </p>
          </Reveal>

          <div className="bento">
            {HOW_DETAIL.map((h, i) => {
              const IconTag = Icon[h.icon];
              return (
                <Reveal key={h.t} className="card wide" delay={i * 60}>
                  <div className="icon-box">
                    <IconTag size={24} />
                  </div>
                  <h3>{h.t}</h3>
                  <p>{h.d}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split">
            {AUDIENCE.map((a, i) => (
              <Reveal key={a.t} className="escrow" delay={i * 120}>
                <h3 className="h3" style={{ marginBottom: 20 }}>
                  {a.t}
                </h3>
                <ul className="checklist" style={{ marginTop: 0 }}>
                  {a.items.map((it) => (
                    <li key={it}>
                      <span className="check-badge">
                        <Icon.check />
                      </span>
                      <span style={{ fontSize: 14.5, color: 'var(--text)' }}>{it}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <Reveal className="cta">
            <h2 className="h2">
              جاهز تجرّب <span className="gradient-text">G2P</span>؟
            </h2>
            <StoreButtons />
            <Link href="/privacy/" className="btn btn-ghost" style={{ marginTop: 6 }}>
              اقرأ سياسة الخصوصية أولاً
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
