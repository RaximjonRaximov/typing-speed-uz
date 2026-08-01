import { getLeaderboard, getCategories } from '@/lib/data';
import { LeaderboardTable } from '@/components/LeaderboardTable';
import { PageHeader } from '@/components/ui/PageHeader';
import Link from 'next/link';
import { TextCategory } from '@prisma/client';

export default async function LeaderboardPage({ searchParams }: { searchParams: { category?: string } }) {
  const category = searchParams?.category as TextCategory | undefined;
  const [scores, categories] = await Promise.all([getLeaderboard({ category, limit: 100 }), getCategories()]);

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader
        title="Leaderboard"
        description="Eng yuqori WPM natijalari. Kategoriya bo'yicha filtrlash mumkin."
      />
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/leaderboard">
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${!category ? 'bg-slate-900 text-white' : 'border'}`}>
            Barchasi
          </span>
        </Link>
        {categories.map((c) => (
          <Link key={c} href={`/leaderboard?category=${c}`}>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${
                category === c ? 'bg-slate-900 text-white' : 'border'
              }`}
            >
              {c.toLowerCase()}
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-6">
        <LeaderboardTable scores={scores} />
      </div>
    </div>
  );
}
