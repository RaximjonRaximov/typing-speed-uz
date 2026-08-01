import { Score, Text } from '@prisma/client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Trophy } from 'lucide-react';

type ScoreWithText = Score & { text: Pick<Text, 'title' | 'category'> };

interface LeaderboardTableProps {
  scores: ScoreWithText[];
}

export function LeaderboardTable({ scores }: LeaderboardTableProps) {
  return (
    <div className="rounded-xl border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Taxallus</TableHead>
            <TableHead>WPM</TableHead>
            <TableHead>CPM</TableHead>
            <TableHead>Aniqlik</TableHead>
            <TableHead>Xatolar</TableHead>
            <TableHead>Matn</TableHead>
            <TableHead>Kategoriya</TableHead>
            <TableHead>Sana</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scores.map((s, i) => (
            <TableRow key={s.id}>
              <TableCell className="font-medium">
                {i === 0 ? <Trophy className="h-5 w-5 text-amber-500" /> : i + 1}
              </TableCell>
              <TableCell>{s.nickname}</TableCell>
              <TableCell className="font-bold">{s.wpm}</TableCell>
              <TableCell>{s.cpm}</TableCell>
              <TableCell>{s.accuracy.toFixed(1)}%</TableCell>
              <TableCell>{s.errors}</TableCell>
              <TableCell className="max-w-[160px] truncate">{s.text.title}</TableCell>
              <TableCell>
                <Badge className="bg-secondary text-secondary-foreground border-transparent">{s.text.category}</Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(s.createdAt).toLocaleDateString('uz-UZ')}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {scores.length === 0 && (
        <p className="p-8 text-center text-muted-foreground">Hali natijalar yo'q.</p>
      )}
    </div>
  );
}
