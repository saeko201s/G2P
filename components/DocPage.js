import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { Icon } from '@/components/Icons';
import { Signature } from '@/components/Logo';
import { SITE } from '@/lib/site';
import { DOC_LIST } from '@/lib/legal';

/** يحوّل عنوان القسم إلى معرّف صالح للرابط. */
function slugify(text, index) {
  const clean = text
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
  // العربية تصلح في الـ id لكنها تُرمَّز في الرابط بشكل طويل وقبيح،
  // فنُبقي رقم القسم بادئةً تضمن التفرد والقراءة.
  return `s${index + 1}-${clean.slice(0, 40)}`;
}

/**
 * قالب موحّد لكل وثيقة قانونية.
 *
 * لو كتبت كل صفحة بيدها لصار عندي ست نسخ من نفس التخطيط، وأول تعديل على
 * الفهرس يتطلب ست تعديلات. المحتوى في lib/legal.js والشكل هنا، مرة واحدة.
 */
export default function DocPage({ doc, children }) {
  const IconTag = Icon[doc.icon] || Icon.gavel;
  const others = DOC_LIST.filter((d) => d.slug !== doc.slug).slice(0, 3);

  return (
    <>
      <section className="doc-hero">
        <div className="container">
          <Reveal className="doc-hero-inner">
            <span className="doc-icon">
              <IconTag size={30} />
            </span>
            <div>
              <h1 className="doc-title">{doc.title}</h1>
              <p className="doc-intro">{doc.intro}</p>
              <span className="doc-meta">
                <Icon.clock size={14} /> آخر تحديث: {SITE.lastUpdated}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container">
        <div className="doc-layout">
          <Reveal as="aside" className="doc-toc">
            <h4>محتويات الصفحة</h4>
            <ol>
              {doc.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#${slugify(s.title, i)}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="doc-body">
            {doc.sections.map((s, i) => (
              <Reveal
                as="section"
                key={s.title}
                id={slugify(s.title, i)}
                className="doc-section"
                delay={Math.min(i * 40, 200)}
              >
                <h2>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                <p>{s.body}</p>
              </Reveal>
            ))}

            {children}

            <Reveal className="doc-note">
              <b>عندك سؤال عن هذه الوثيقة؟</b> راسلنا على{' '}
              <a href={`mailto:${SITE.supportEmail}`} className="latin orange-text">
                {SITE.supportEmail}
              </a>{' '}
              من البريد المسجّل في حسابك. النسخة نفسها متاحة داخل التطبيق في «مركز G2P» ← اختر
              الوثيقة.
            </Reveal>
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <h3 className="h3" style={{ marginBottom: 18 }}>
            وثائق أخرى
          </h3>
          <div className="doc-more">
            {others.map((d) => (
              <Link key={d.slug} href={`/${d.slug}/`}>
                <b>{d.title}</b>
                <span>{d.intro.slice(0, 62)}…</span>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Signature size={12} />
          </div>
        </div>
      </section>
    </>
  );
}
