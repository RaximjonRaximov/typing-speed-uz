import { getTexts, getStats } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { Plus, FileText } from 'lucide-react';

export default async function DashboardPage() {
  const [texts, stats] = await Promise.all([getTexts(), getStats()]);
  const [activeTexts, totalScores, avgStats, maxStats] = stats;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin dashboard</h1>
        <Link href="/dashboard/texts/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Yangi matn
          </Button>
        </Link>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Jami matnlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{texts.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Faol matnlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{activeTexts}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Jami urinishlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalScores}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Eng yuqori WPM</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{maxStats._max.wpm || 0}</div>
          </CardContent>
        </Card>
      </div>

      <h2 className="mb-4 text-xl font-bold">Matnlar ro'yxati</h2>
      <div className="space-y-3">
        {texts.map((text) => (
          <Card key={text.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">{text.title}</p>
                <p className="text-xs text-muted-foreground">
                  {text.category} • {text.content.length} belgi • {text.active ? 'Faol' : 'Nofaol'}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/dashboard/texts/${text.id}/edit`}>
                <Button variant="outline" size="sm">
                  Tahrirlash
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
