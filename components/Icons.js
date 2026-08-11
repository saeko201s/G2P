/**
 * أيقونات SVG مرسومة يدوياً بدل مكتبة أيقونات.
 *
 * مكتبة كاملة لأجل عشرين أيقونة تعني ميغابايت في الحزمة وخط ثالث يُحمَّل.
 * كلها stroke بنفس السماكة، فتبقى العائلة متسقة بصرياً.
 */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Svg({ size = 24, children, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...rest}>
      {children}
    </svg>
  );
}

export const Icon = {
  lock: (p) => (
    <Svg {...p}>
      <rect x="4" y="10" width="16" height="10" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </Svg>
  ),
  gavel: (p) => (
    <Svg {...p}>
      <path d="M12 3v7M8.5 6.5h7M5 21h14M7 17h10l-1-4H8z" />
    </Svg>
  ),
  shield: (p) => (
    <Svg {...p}>
      <path d="M12 3l7 3v6c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </Svg>
  ),
  wallet: (p) => (
    <Svg {...p}>
      <path d="M3 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="M19 10h2v4h-2a2 2 0 0 1 0-4z" />
    </Svg>
  ),
  health: (p) => (
    <Svg {...p}>
      <path d="M12 3l7 3v6c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6z" />
      <path d="M12 9v6M9 12h6" />
    </Svg>
  ),
  sparkle: (p) => (
    <Svg {...p}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
      <path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" />
    </Svg>
  ),
  support: (p) => (
    <Svg {...p}>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="2.5" y="13" width="4" height="6" rx="1.6" />
      <rect x="17.5" y="13" width="4" height="6" rx="1.6" />
      <path d="M19.5 19v.5a2.5 2.5 0 0 1-2.5 2.5h-2.5" />
    </Svg>
  ),
  compare: (p) => (
    <Svg {...p}>
      <path d="M4 7h7M4 17h7M17 4v16" />
      <path d="M14 8l3-3 3 3" />
      <rect x="3" y="4" width="9" height="6" rx="1.6" />
      <rect x="3" y="14" width="9" height="6" rx="1.6" />
    </Svg>
  ),
  bolt: (p) => (
    <Svg {...p}>
      <path d="M13 2L4.5 13.5H11l-1 8.5 8.5-11.5H12z" />
    </Svg>
  ),
  chat: (p) => (
    <Svg {...p}>
      <path d="M20 12a7.5 7.5 0 0 1-11 6.6L4 20l1.4-4.6A7.5 7.5 0 1 1 20 12z" />
      <path d="M9 11.5h6M9 14.5h3.5" />
    </Svg>
  ),
  star: (p) => (
    <Svg {...p}>
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />
    </Svg>
  ),
  badge: (p) => (
    <Svg {...p}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M9 13.5L7.5 21l4.5-2.3L16.5 21 15 13.5" />
    </Svg>
  ),
  layers: (p) => (
    <Svg {...p}>
      <path d="M12 3l8.5 4.5L12 12 3.5 7.5z" />
      <path d="M4 12l8 4.3 8-4.3M4 16.3l8 4.3 8-4.3" />
    </Svg>
  ),
  refresh: (p) => (
    <Svg {...p}>
      <path d="M20 12a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v4.5h-4.5" />
    </Svg>
  ),
  eye: (p) => (
    <Svg {...p}>
      <path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12 17.9 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.8" />
    </Svg>
  ),
  check: (p) => (
    <Svg size={16} {...p}>
      <path d="M4.5 12.5l4.5 4.5 10-10" />
    </Svg>
  ),
  arrow: (p) => (
    <Svg size={18} {...p}>
      <path d="M14 6l-6 6 6 6" />
    </Svg>
  ),
  mail: (p) => (
    <Svg {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7.5l8.5 5.5 8.5-5.5" />
    </Svg>
  ),
  trash: (p) => (
    <Svg {...p}>
      <path d="M4 7h16M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7" />
      <path d="M6.5 7l1 12.5A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5L17.5 7" />
    </Svg>
  ),
  menu: (p) => (
    <Svg size={20} {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  ),
  close: (p) => (
    <Svg size={20} {...p}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  ),
  // شعارات القنوات: مملوءة لا محدّدة، فهي علامات لا أيقونات واجهة.
  whatsapp: ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.03c-.24.68-1.42 1.31-1.96 1.36-.5.05-.98.23-3.3-.69-2.78-1.1-4.55-3.94-4.69-4.12-.14-.18-1.12-1.49-1.12-2.85s.71-2.02.97-2.3c.25-.27.55-.34.73-.34s.37 0 .53.01c.17.01.4-.06.62.48.24.57.8 1.96.87 2.1.07.14.12.31.02.49-.09.18-.14.29-.28.45-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.27.72 1.19 1.55 1.93 1.07.95 1.97 1.25 2.25 1.39.28.14.44.12.6-.07.16-.19.69-.81.88-1.08.18-.28.37-.23.62-.14.25.09 1.6.76 1.87.9.28.14.46.2.53.32.07.11.07.65-.17 1.33z" />
    </svg>
  ),
  telegram: ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.7 3.5 2.9 10.75c-1.28.5-1.27 1.22-.23 1.53l4.7 1.47 1.82 5.57c.22.6.11.84.74.84.49 0 .7-.22.98-.49l2.35-2.29 4.89 3.61c.9.5 1.55.24 1.77-.83l3.2-15.09c.33-1.31-.5-1.9-1.42-1.57zM7.6 13.4l10.6-6.69c.53-.32 1.01-.15.61.2l-9.07 8.19-.35 3.77-1.79-5.47z" />
    </svg>
  ),
  instagram: ({ size = 24 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base}>
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  clock: (p) => (
    <Svg {...p}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  ),
};
