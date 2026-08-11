'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';
import { Icon } from './Icons';
import { NAV_LINKS, SITE } from '@/lib/site';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // القائمة مفتوحة والصفحة تتمرر خلفها يبدو كعطل. نقفل التمرير ما دامت مفتوحة.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="nav-inner">
          <Link href="/" className="logo" aria-label="G2P — الصفحة الرئيسية">
            <Logo height={26} />
            <span className="logo-tag">PLAY MORE. PAY LESS.</span>
          </Link>

          <nav className="nav-links" aria-label="التنقل الرئيسي">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="nav-link">
                {l.label}
              </Link>
            ))}
          </nav>

          <a href="#download" className="btn btn-primary nav-cta">
            حمّل التطبيق
          </a>

          <button
            className="nav-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {open ? <Icon.close /> : <Icon.menu />}
          </button>
        </div>
      </div>

      <div className={`nav-mobile${open ? ' open' : ''}`}>
        {NAV_LINKS.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/privacy/" onClick={() => setOpen(false)}>
          سياسة الخصوصية
        </Link>
        <Link href="/terms/" onClick={() => setOpen(false)}>
          شروط الاستخدام
        </Link>
        <a
          href="#download"
          className="btn btn-primary"
          style={{ marginTop: 10 }}
          onClick={() => setOpen(false)}
        >
          حمّل {SITE.name}
        </a>
      </div>
    </header>
  );
}
