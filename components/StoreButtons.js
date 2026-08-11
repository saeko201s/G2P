/**
 * أزرار المتجرين.
 *
 * الرابط '#' يعني أن التطبيق لم يُنشر بعد، فيظهر الزر بشارة «قريباً» ولا
 * يقود لصفحة فارغة. بدّل الروابط في lib/site.js وتختفي الشارة وحدها.
 */

import { SITE } from '@/lib/site';

function AppleMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.36 12.72c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.79-.41 6.92 1.16 9.18.77 1.11 1.68 2.35 2.87 2.3 1.15-.05 1.59-.74 2.98-.74 1.39 0 1.78.74 3 .72 1.24-.02 2.02-1.12 2.78-2.24.88-1.28 1.24-2.52 1.26-2.59-.03-.01-2.41-.93-2.42-3.7zM14.09 5.9c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.68-1.09 1.77-.95 2.81 1.02.08 2.05-.52 2.68-1.28z" />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg width="24" height="26" viewBox="0 0 24 26" aria-hidden="true">
      <defs>
        <linearGradient id="pg-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C3FF" />
          <stop offset="100%" stopColor="#00E2A0" />
        </linearGradient>
        <linearGradient id="pg-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFD200" />
          <stop offset="100%" stopColor="#FF9500" />
        </linearGradient>
        <linearGradient id="pg-c" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF3A44" />
          <stop offset="100%" stopColor="#C31162" />
        </linearGradient>
      </defs>
      {/* المثلث الأيسر: جسم الأيقونة */}
      <path d="M2 1.6v22.8c0 .8.85 1.3 1.5.85L15 13 3.5.75C2.85.3 2 .8 2 1.6z" fill="url(#pg-a)" />
      {/* اللسان الأيمن العلوي */}
      <path d="M15 13l4.9-5.2 2.35 1.35c1 .58 1 2.12 0 2.7L19.9 13z" fill="url(#pg-b)" />
      {/* السفلي */}
      <path d="M3.5 25.25L15 13l4.9 5.2-16.4 7.05z" fill="url(#pg-c)" opacity="0.95" />
    </svg>
  );
}

function StoreButton({ href, mark, small, big, label }) {
  const soon = !href || href === '#';
  return (
    <a
      className={`store-btn${soon ? ' soon' : ''}`}
      href={soon ? undefined : href}
      target={soon ? undefined : '_blank'}
      rel={soon ? undefined : 'noopener noreferrer'}
      aria-label={label}
      role={soon ? 'link' : undefined}
      aria-disabled={soon || undefined}
    >
      {mark}
      <span className="store-btn-text">
        <small>{small}</small>
        <strong>{big}</strong>
      </span>
    </a>
  );
}

export default function StoreButtons() {
  return (
    <div className="store-row">
      <StoreButton
        href={SITE.appStoreUrl}
        mark={<AppleMark />}
        small="Download on the"
        big="App Store"
        label="تحميل G2P من App Store"
      />
      <StoreButton
        href={SITE.playStoreUrl}
        mark={<PlayMark />}
        small="GET IT ON"
        big="Google Play"
        label="تحميل G2P من Google Play"
      />
    </div>
  );
}
