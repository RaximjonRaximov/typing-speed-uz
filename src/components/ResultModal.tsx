'use client';

import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Trophy, Target, Zap, AlertCircle, Clock } from 'lucide-react';

interface ResultModalProps {
  wpm: number;
  cpm: number;
  accuracy: number;
  errors: number;
  duration: number;
  nickname: string;
  setNickname: (v: string) => void;
  onSubmit: (formData: FormData) => void;
  isPending: boolean;
}

export function ResultModal({
  wpm,
  cpm,
  accuracy,
  errors,
  duration,
  nickname,
  setNickname,
  onSubmit,
  isPending,
}: ResultModalProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
      <Card className="w-full max-w-md animate-slide-up">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Trophy className="h-6 w-6 text-amber-500" />
            Test tugadi!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Stat label="WPM" value={wpm} icon={Zap} />
            <Stat label="CPM" value={cpm} icon={Zap} />
            <Stat label="Aniqlik" value={`${accuracy}%`} icon={Target} />
            <Stat label="Xatolar" value={errors} icon={AlertCircle} />
            <Stat label="Vaqt" value={`${duration}s`} icon={Clock} className="col-span-2" />
          </div>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="hidden" name="wpm" value={wpm} />
            <input type="hidden" name="cpm" value={cpm} />
            <input type="hidden" name="accuracy" value={accuracy} />
            <input type="hidden" name="errors" value={errors} />
            <input type="hidden" name="duration" value={duration} />
            <Label htmlFor="nickname">Taxallus</Label>
            <Input
              id="nickname"
              name="nickname"
              placeholder="Taxallusingizni kiriting"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              minLength={2}
              maxLength={30}
              required
            />
            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? 'Saqlanmoqda...' : 'Natijani leaderboardga saqlash'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function Stat({
  label,
  value,
  icon: Icon,
  className,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  className?: string;
}) {
  return (
    <div className={`rounded-lg border bg-muted/40 p-3 text-center ${className}`}>
      <Icon className="mx-auto h-4 w-4 text-muted-foreground" />
      <div className="mt-1 text-xl font-bold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
