import DocPage from '@/components/DocPage';
import { DOCS } from '@/lib/legal';

export const metadata = {
  title: 'الضمان وحماية المشتري',
  description:
    'متى يشمل ضمان G2P طلبك ومتى لا يشمله، وكيف يتحرك المبلغ المحجوز في الضمان بين المشتري والتاجر.',
};

export default function Page() {
  return <DocPage doc={DOCS.warranty} />;
}
