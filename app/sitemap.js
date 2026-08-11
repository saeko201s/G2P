import { SITE } from '@/lib/site';

// مع output:'export' لا يوجد خادم يولّد الملف عند الطلب، فلازم نصرّح أنه ثابت.
export const dynamic = 'force-static';

const PATHS = [
  '',
  '/about',
  '/privacy',
  '/terms',
  '/warranty',
  '/wallet',
  '/safety',
  '/support',
  '/delete-account',
];

export default function sitemap() {
  const now = new Date();
  return PATHS.map((p) => ({
    url: `${SITE.url}${p}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
