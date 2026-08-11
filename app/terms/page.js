import DocPage from '@/components/DocPage';
import { DOCS } from '@/lib/legal';

export const metadata = {
  title: 'شروط وسياسة الاستخدام',
  description:
    'شروط استخدام تطبيق G2P: الحساب والأهلية، الطلبات، دور المنصة، الدفع، الاستخدامات الممنوعة وحدود المسؤولية.',
};

export default function Page() {
  return <DocPage doc={DOCS.terms} />;
}
