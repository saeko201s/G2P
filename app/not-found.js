import Link from 'next/link';
import { Signature } from '@/components/Logo';

export const metadata = { title: 'الصفحة غير موجودة' };

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 190, textAlign: 'center' }}>
      <div className="container container-narrow">
        <div className="display gradient-text latin" style={{ fontSize: '6rem' }}>
          404
        </div>
        <h1 className="h2" style={{ marginBlock: '14px 16px' }}>
          ما لقينا هذي الصفحة
        </h1>
        <p className="lead" style={{ marginInline: 'auto' }}>
          يمكن الرابط تغيّر أو انكتب غلط. ارجع للرئيسية أو افتح إحدى صفحات السياسات.
        </p>
        <div
          style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 30 }}
        >
          <Link href="/" className="btn btn-primary">
            الصفحة الرئيسية
          </Link>
          <Link href="/privacy/" className="btn btn-ghost">
            سياسة الخصوصية
          </Link>
          <Link href="/support/" className="btn btn-ghost">
            الدعم
          </Link>
        </div>
        <div style={{ marginTop: 46 }}>
          <Signature size={12} />
        </div>
      </div>
    </section>
  );
}
