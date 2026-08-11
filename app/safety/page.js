import DocPage from '@/components/DocPage';
import { DOCS } from '@/lib/legal';

export const metadata = {
  title: 'الاستخدام الآمن والمسؤول',
  description:
    'خطوات بسيطة لحماية حسابك وطلباتك في G2P، ومسؤوليات التاجر، وطريقة الإبلاغ عن المحتوى المسيء.',
};

export default function Page() {
  return <DocPage doc={DOCS.safety} />;
}
