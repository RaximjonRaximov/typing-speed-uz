import { Text } from '@prisma/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

interface TextCardProps {
  text: Text;
}

export function TextCard({ text }: TextCardProps) {
  const preview = text.content.slice(0, 80) + (text.content.length > 80 ? '...' : '');
  return (
    <Card className="flex flex-col transition-shadow hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="line-clamp-1 text-lg">{text.title}</CardTitle>
          <Badge className="bg-secondary text-secondary-foreground border-transparent">{text.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <p className="whitespace-pre-wrap text-sm text-muted-foreground">{preview}</p>
        <div className="mt-auto flex items-center justify-between text-xs text-muted-foreground">
          <span>{text.content.length} belgi</span>
          <Link href={`/test/${text.id}`}>
            <Button size="sm">Boshlash</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
