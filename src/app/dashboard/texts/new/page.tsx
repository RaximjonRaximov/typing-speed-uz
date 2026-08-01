import { TextForm } from '@/components/TextForm';
import { PageHeader } from '@/components/ui/PageHeader';
import { getCategories } from '@/lib/data';

export default async function NewTextPage() {
  const categories = await getCategories();
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <PageHeader title="Yangi matn qo'shish" description="Mashq uchun yangi matn yaratish" />
      <TextForm categories={categories} />
    </div>
  );
}
