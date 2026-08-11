import DocPage from '@/components/DocPage';
import { DOCS } from '@/lib/legal';

export const metadata = {
  title: 'سياسة الخصوصية',
  description:
    'ما الذي يجمعه تطبيق G2P من بيانات، لماذا يستخدمه، كم يحتفظ به، ومع من يشاركه — وكيف تحذف حسابك.',
};

export default function Page() {
  return <DocPage doc={DOCS.privacy} />;
}
