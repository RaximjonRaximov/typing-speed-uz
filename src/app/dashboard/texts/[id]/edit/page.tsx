import { notFound } from 'next/navigation';
import { getTextById, getCategories } from '@/lib/data';
import { TextForm } from '@/components/TextForm';

export default async function EditTextPage({ params }: { params: { id: string } }) {
  const [text, categories] = await Promise.all([getTextById(params.id), getCategories()]);
  if (!text) notFound();
  return (
    <div className="container mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Matnni tahrirlash</h1>
      <TextForm categories={categories} text={text} />
    </div>
  );
}
