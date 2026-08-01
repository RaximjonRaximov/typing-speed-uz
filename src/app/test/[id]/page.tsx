import { notFound } from 'next/navigation';
import { getActiveText, getTexts } from '@/lib/data';
import { TypingArea } from '@/components/TypingArea';

export default async function TestPage({ params }: { params: { id: string } }) {
  const text = await getActiveText(params.id);
  if (!text) notFound();
  const allTexts = await getTexts({ active: true });
  return (
    <div className="container mx-auto px-4 py-8">
      <TypingArea text={text} texts={allTexts} />
    </div>
  );
}
