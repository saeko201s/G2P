'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * ظهور تدريجي عند دخول العنصر الشاشة.
 *
 * IntersectionObserver لا مكتبة حركة: العنصر يُراقَب مرة واحدة ثم يُفصل
 * المراقب، فلا يبقى شيء يعمل بعد أن يظهر. من يعطّل الحركة في نظامه يرى
 * المحتوى ظاهراً مباشرة (تكفّلت به قاعدة prefers-reduced-motion).
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
  style,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' visible' : ''}${className ? ' ' + className : ''}`}
      // الدمج لا الاستبدال: من يمرّر style للبطاقة لا يقصد إلغاء تأخير ظهورها.
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
