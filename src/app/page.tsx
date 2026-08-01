import { getTexts, getCategories, getStats, getRecentScores } from '@/lib/data';
import { TextCard } from '@/components/TextCard';
import { Stats } from '@/components/Stats';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import Link from 'next/link';
import { Trophy, Keyboard, BarChart3 } from 'lucide-react';

export default async function HomePage() {
  const [texts, categories, stats, recent] = await Promise.all([
    getTexts({ active: true }),
    getCategories(),
    getStats(),
    getRecentScores(5),
  ]);

  const [textCount, scoreCount, avgStats, maxStats] = stats;

  return (
    <div className="container mx-auto space-y-16 px-4 py-10">
      <section className="animate-fade-in text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          Tez yozishni mashq qiling
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          O'zbek, ingliz va dasturiy kod matnlari bilan klaviatura tezligingizni oshiring. Natijalarni leaderboard da saqlang va do'stlaringiz bilan musobaka qiling.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href={texts[0] ? `/test/${texts[0].id}` : '/'}>
            <Button size="lg" className="gap-2">
              <Keyboard className="h-5 w-5" />
              Boshlash
            </Button>
          </Link>
          <Link href="/leaderboard">
            <Button size="lg" variant="secondary" className="gap-2">
              <Trophy className="h-5 w-5" />
              Leaderboard
            </Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <Stats
          textCount={textCount}
          scoreCount={scoreCount}
          avgWpm={Math.round(avgStats._avg.wpm || 0)}
          avgAccuracy={+(avgStats._avg.accuracy || 0).toFixed(1)}
          maxWpm={maxStats._max.wpm || 0}
        />
      </section>

      <section>
        <PageHeader
          title="Mashq matnlari"
          description={`Faol matnlar (${textCount} ta) — o'zingizga mos kategoriyani tanlang`}
        />
        {categories.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/">
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">Barchasi</span>
            </Link>
            {categories.map((c) => (
              <span key={c} className="rounded-full border px-3 py-1 text-xs font-medium capitalize">
                {c.toLowerCase()}
              </span>
            ))}
          </div>
        )}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {texts.map((text) => (
            <TextCard key={text.id} text={text} />
          ))}
        </div>
      </section>

      <section>
        <PageHeader
          title="So'nggi natijalar"
          description="Yangi qayd etilgan WPM natijalari"
        />
        <div className="mt-4 rounded-xl border bg-card">
          <div className="grid grid-cols-5 gap-4 border-b px-4 py-3 text-sm font-medium text-muted-foreground">
            <span>Taxallus</span>
            <span>WPM</span>
            <span>Aniqlik</span>
            <span>Matn</span>
            <span>Sana</span>
          </div>
          {recent.map((s) => (
            <div
              key={s.id}
              className="grid grid-cols-5 gap-4 px-4 py-3 text-sm hover:bg-muted/50"
            >
              <span className="font-medium">{s.nickname}</span>
              <span>{s.wpm}</span>
              <span>{s.accuracy.toFixed(1)}%</span>
              <span className="truncate">{s.text.title}</span>
              <span className="text-muted-foreground">
                {new Date(s.createdAt).toLocaleDateString('uz-UZ')}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
