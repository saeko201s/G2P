/**
 * خادم محلي بسيط لمعاينة مجلد out/ المُصدَّر.
 *
 * فتح out/index.html بالنقر المزدوج لا يشتغل: المتصفح يفتحه ببروتوكول
 * file://، فرابط مثل /about/ يصير file:///about/ ويطلع خطأ. الموقع صفحات
 * متعددة، ولازم يُقدَّم عبر HTTP مثل ما راح يكون على الاستضافة.
 *
 * بلا أي تبعية: node وحده. للتشغيل:  npm run preview
 */

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize, resolve as resolvePath, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';

// fileURLToPath لا URL.pathname: على ويندوز الثاني يعطي "/C:/..." بشرطات
// أمامية، فتفشل كل مقارنة مع مسار يبنيه join بشرطات خلفية.
const ROOT = resolvePath(fileURLToPath(new URL('../out/', import.meta.url)));
const PORT = Number(process.env.PORT) || 4000;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

async function resolve(urlPath) {
  // منع الخروج من مجلد out عبر ../ في الرابط.
  const safe = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^([/\\])+/, '');
  const candidates = [join(ROOT, safe)];
  if (!extname(safe)) candidates.push(join(ROOT, safe, 'index.html'));

  for (const candidate of candidates) {
    // المقارنة بـ relative لا بـ startsWith: تتعامل مع اختلاف الشرطات
    // وحساسية الأحرف على ويندوز بدل ما تُقارن نصّين.
    const inside = relative(ROOT, candidate);
    if (inside.startsWith('..') || isAbsolute(inside)) continue;
    try {
      const info = await stat(candidate);
      if (info.isFile()) return candidate;
    } catch {
      // الملف غير موجود، جرّب المرشّح التالي.
    }
  }
  return null;
}

createServer(async (req, res) => {
  const file = (await resolve(req.url || '/')) ?? join(ROOT, '404.html');
  try {
    const body = await readFile(file);
    const type = TYPES[extname(file)] || 'application/octet-stream';
    res.writeHead(file.endsWith('404.html') ? 404 : 200, { 'Content-Type': type });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404');
  }
}).listen(PORT, () => {
  console.log(`\n  معاينة الموقع المُصدَّر:  http://localhost:${PORT}\n`);
});
