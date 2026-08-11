import DocPage from '@/components/DocPage';
import { DOCS } from '@/lib/legal';

export const metadata = {
  title: 'المحفظة والدفع',
  description:
    'كيف تشحن محفظة G2P، طبيعة الرصيد، الخصم والعمولة، الاسترجاع، ومستحقات التجار.',
};

export default function Page() {
  return <DocPage doc={DOCS.wallet} />;
}
