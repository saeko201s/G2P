import Link from 'next/link';
import Logo, { Signature } from './Logo';
import { Icon } from './Icons';
import { CHANNELS, SITE } from '@/lib/site';

const LEGAL = [
  { href: '/privacy/', label: 'سياسة الخصوصية' },
  { href: '/terms/', label: 'شروط الاستخدام' },
  { href: '/warranty/', label: 'الضمان وحماية المشتري' },
  { href: '/wallet/', label: 'المحفظة والدفع' },
  { href: '/safety/', label: 'الاستخدام الآمن' },
  { href: '/delete-account/', label: 'حذف الحساب' },
];

const PRODUCT = [
  { href: '/#features', label: 'المزايا' },
  { href: '/#how', label: 'كيف يعمل' },
  { href: '/#merchants', label: 'للتجار' },
  { href: '/#security', label: 'الضمان والأمان' },
  { href: '/#download', label: 'التحميل' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo height={30} />
            <p
              style={{
                color: 'var(--text-2)',
                fontSize: 13.5,
                lineHeight: 1.85,
                marginBlock: '16px 18px',
                maxWidth: 340,
              }}
            >
              {SITE.description}
            </p>
            <Signature size={12} />
          </div>

          <div>
            <h4>المنصّة</h4>
            <ul className="footer-links">
              {PRODUCT.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>السياسات</h4>
            <ul className="footer-links">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>التواصل</h4>
            <ul className="footer-links">
              <li>
                <Link href="/support/">مركز الدعم</Link>
              </li>
              <li>
                <Link href="/about/">حول G2P</Link>
              </li>
              <li>
                <a href={`mailto:${SITE.supportEmail}`} className="latin">
                  {SITE.supportEmail}
                </a>
              </li>
            </ul>

            <div className="footer-social">
              {CHANNELS.map((c) => {
                const IconTag = Icon[c.id];
                return (
                  <a
                    key={c.id}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.label} — ${c.value}`}
                    title={`${c.label}: ${c.value}`}
                    style={{ '--ch': c.color }}
                  >
                    <IconTag size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} G2P. جميع الحقوق محفوظة — {SITE.country}.
          </span>
          <span>
            أسماء الألعاب والمنصات المذكورة علامات تجارية تخص أصحابها، ولا يعني ذكرها ارتباطاً بنا.
          </span>
        </div>
      </div>
    </footer>
  );
}
