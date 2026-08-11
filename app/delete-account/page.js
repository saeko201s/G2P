import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { Icon } from '@/components/Icons';
import { SITE } from '@/lib/site';

export const metadata = {
  title: 'حذف الحساب وبياناته',
  description:
    'كيف تحذف حساب G2P نهائياً من داخل التطبيق أو بطلب عبر البريد، وما الذي يُحذف وما الذي يبقى ولماذا.',
};

/**
 * صفحة حذف الحساب.
 *
 * Google Play يشترط رابطاً عاماً يشرح كيف يُحذف الحساب ويصل إليه المستخدم
 * بدون تثبيت التطبيق — لذلك هي صفحة مستقلة لا قسم داخل الخصوصية.
 */

const STEPS = [
  'افتح تطبيق G2P وسجّل الدخول بحسابك.',
  'اذهب إلى تبويب «حسابي» من الشريط السفلي.',
  'انزل إلى أسفل الصفحة واضغط «حذف الحساب نهائياً».',
  'أكّد العملية. يُحذف الحساب فوراً ولا يمكن التراجع.',
];

const DELETED = [
  'حساب الدخول (البريد وكلمة المرور)',
  'ملفك الشخصي: الاسم المعروض والصورة',
  'سلة الشراء والمفضّلة',
  'طلب التاجر إن قدّمته، مع صور الهوية المرفوعة',
  'تذاكر الدعم المرتبطة بحسابك',
];

const KEPT = [
  {
    t: 'تقييمات الطلبات المكتملة',
    d: 'تبقى منشورة بلا أي ربط بهويتك، لأنها تخص سمعة التاجر أمام بقية المشترين.',
  },
  {
    t: 'سجلات مالية محدودة',
    d: 'ما يفرضه منع الاحتيال وحماية الحقوق المالية، بأقل قدر ممكن وبلا بيانات تعريفية حيثما أمكن.',
  },
  {
    t: 'سجلات الطلبات',
    d: 'تُحذف تلقائياً بعد سبعة أيام من اكتمالها ضمن سياسة الاحتفاظ، سواء حذفت حسابك أو لا.',
  },
];

export default function Page() {
  return (
    <>
      <section className="doc-hero">
        <div className="container">
          <Reveal className="doc-hero-inner">
            <span className="doc-icon">
              <Icon.trash size={30} />
            </span>
            <div>
              <h1 className="doc-title">حذف الحساب وبياناته</h1>
              <p className="doc-intro">
                تقدر تحذف حسابك في G2P نهائياً بنفسك من داخل التطبيق، بلا طلب ولا انتظار موافقة.
                هذه الصفحة تشرح الخطوات، وما الذي يُحذف، وما الذي يبقى ولماذا.
              </p>
              <span className="doc-meta">
                <Icon.clock size={14} /> آخر تحديث: {SITE.lastUpdated}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <div className="doc-layout" style={{ gridTemplateColumns: '1fr' }}>
          <div className="doc-body">
            <Reveal className="doc-section">
              <h2>
                <span className="n">01</span>
                الحذف من داخل التطبيق
              </h2>
              <ol style={{ paddingInlineStart: 20, marginTop: 12, color: 'var(--text-2)' }}>
                {STEPS.map((s) => (
                  <li key={s} style={{ marginBottom: 10, fontSize: 14.5, lineHeight: 1.9 }}>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="doc-section">
              <h2>
                <span className="n">02</span>
                ما الذي يُحذف
              </h2>
              <ul className="checklist" style={{ marginTop: 12 }}>
                {DELETED.map((d) => (
                  <li key={d}>
                    <span className="check-badge">
                      <Icon.check />
                    </span>
                    <span style={{ fontSize: 14.5 }}>{d}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="doc-section">
              <h2>
                <span className="n">03</span>
                ما الذي يبقى ولماذا
              </h2>
              <div style={{ display: 'grid', gap: 14, marginTop: 12 }}>
                {KEPT.map((k) => (
                  <div key={k.t}>
                    <b style={{ fontSize: 14.5, display: 'block', marginBottom: 4 }}>{k.t}</b>
                    <p style={{ margin: 0 }}>{k.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="doc-section">
              <h2>
                <span className="n">04</span>
                حسابات التجار
              </h2>
              <p>
                لا يمكن حذف حساب تاجر ذاتياً، لأنه مرتبط بأرصدة والتزامات مالية تجاه مشترين
                وطلبات قائمة. راسل الدعم لتسوية الرصيد أولاً، وبعدها يُحذف الحساب بنفس نطاق الحذف
                المذكور أعلاه.
              </p>
            </Reveal>

            <Reveal className="doc-section">
              <h2>
                <span className="n">05</span>
                إذا ما تقدر تدخل حسابك
              </h2>
              <p>
                إذا فقدت الوصول إلى حسابك أو حذفت التطبيق ولا تقدر تسجّل الدخول، أرسل طلب حذف من
                البريد المسجّل في الحساب إلى{' '}
                <a href={`mailto:${SITE.privacyEmail}`} className="latin orange-text">
                  {SITE.privacyEmail}
                </a>{' '}
                واذكر معرّف حسابك إن كان متاحاً. نتحقق من ملكية الحساب قبل التنفيذ حمايةً لك، ثم
                ننفّذ الحذف بنفس النطاق أعلاه.
              </p>
            </Reveal>

            <Reveal className="doc-note">
              <b>تنبيه:</b> حذف الحساب لا يمكن التراجع عنه. إذا كان في رصيد داخل محفظتك، راجع{' '}
              <Link href="/wallet/" className="orange-text">
                صفحة المحفظة والدفع
              </Link>{' '}
              وتواصل مع الدعم قبل الحذف، لأن الرصيد لا يُسترجع بعد إغلاق الحساب.
            </Reveal>
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="doc-more">
            <Link href="/privacy/">
              <b>سياسة الخصوصية</b>
              <span>ما نجمعه ومدة الاحتفاظ به</span>
            </Link>
            <Link href="/wallet/">
              <b>المحفظة والدفع</b>
              <span>الرصيد والاسترجاع قبل الحذف</span>
            </Link>
            <Link href="/support/">
              <b>التواصل والدعم</b>
              <span>القنوات الرسمية</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
