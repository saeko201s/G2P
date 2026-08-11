/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // الموقع صفحات ثابتة بالكامل: لا قاعدة بيانات ولا API. التصدير الثابت
  // يخلّيه ينرفع على أي استضافة (Vercel، Netlify، حتى GitHub Pages) بلا خادم.
  // احذف السطرين إذا رحت تنشر على Vercel وتريد تستفيد من الميزات الديناميكية.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
