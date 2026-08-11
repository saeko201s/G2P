/**
 * الشعار كـ SVG لا كصورة.
 *
 * ملف PNG يبهت على الشاشات عالية الكثافة ويضيف طلب شبكة لكل صفحة. الحروف
 * هنا مرسومة مسارات، فتبقى حادة بأي حجم ويتغير لونها بالـ CSS.
 */

export default function Logo({ height = 30 }) {
  const id = 'g2p-grad';
  return (
    <svg
      className="logo-mark"
      height={height}
      viewBox="0 0 132 44"
      fill="none"
      role="img"
      aria-label="G2P"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB347" />
          <stop offset="45%" stopColor="#FF8A1F" />
          <stop offset="100%" stopColor="#FF5500" />
        </linearGradient>
      </defs>

      {/* G */}
      <path
        d="M24.5 6H14C7.9 6 3 10.9 3 17v10c0 6.1 4.9 11 11 11h11c1.7 0 3-1.3 3-3V21c0-1.1-.9-2-2-2h-9.5v6H21v5h-7c-2.8 0-5-2.2-5-5V17c0-2.8 2.2-5 5-5h10.5l3.5-6z"
        fill={`url(#${id})`}
      />
      {/* 2 */}
      <path
        d="M45 6h14l6 6v7l-4 4h-12v3h16l-4 6H45c-1.7 0-3-1.3-3-3v-9c0-1.7 1.3-3 3-3h14v-5H41.5L45 6z"
        fill={`url(#${id})`}
      />
      {/* P */}
      <path
        d="M78 6h20c6.1 0 11 4.9 11 11s-4.9 11-11 11h-9v10h-8V6h8v16h9c2.8 0 5-2.2 5-5s-2.2-5-5-5H78V6z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

/** توقيع الهوية: PLAY MORE. PAY LESS. */
export function Signature({ size = 13, letterSpacing = 2.4 }) {
  return (
    <span className="signature" style={{ fontSize: size, letterSpacing }}>
      PLAY <em>MORE</em>. PAY <em>LESS</em>.
    </span>
  );
}
