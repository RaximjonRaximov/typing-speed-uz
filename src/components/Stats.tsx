import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { FileText, Users, Gauge, Target } from 'lucide-react';

interface StatsProps {
  textCount: number;
  scoreCount: number;
  avgWpm: number;
  avgAccuracy: number;
  maxWpm: number;
}

export function Stats({ textCount, scoreCount, avgWpm, avgAccuracy, maxWpm }: StatsProps) {
  const items = [
    { label: 'Faol matnlar', value: textCount, icon: FileText },
    { label: 'Jami urinishlar', value: scoreCount, icon: Users },
    { label: "O'rtacha WPM", value: avgWpm, icon: Gauge },
    { label: 'Eng yuqori WPM', value: maxWpm, icon: Target },
  ];
  return (
    <>
      {items.map((item) => (
        <Card key={item.label}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{item.label}</CardTitle>
            <item.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{item.value}</div>
          </CardContent>
        </Card>
      ))}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">O&apos;rtacha aniqlik</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold">{avgAccuracy}%</div>
        </CardContent>
      </Card>
    </>
  );
}
