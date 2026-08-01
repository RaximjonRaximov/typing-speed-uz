'use client';

import { useCallback, useEffect, useRef, useState, useTransition } from 'react';
import { Text } from '@prisma/client';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { saveScore } from '@/lib/actions';
import { ResultModal } from '@/components/ResultModal';
import { Select } from '@/components/ui/Select';
import { useRouter } from 'next/navigation';

interface TypingAreaProps {
  text: Text;
  texts: Text[];
}

const DURATIONS = [30, 60, 120];

export function TypingArea({ text, texts }: TypingAreaProps) {
  const [duration, setDuration] = useState(60);
  const [input, setInput] = useState('');
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(duration);
  const [errors, setErrors] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [cpm, setCpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [showResult, setShowResult] = useState(false);
  const [nickname, setNickname] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const target = text.content;
  const targetChars = target.split('');

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  const startTest = () => {
    setStarted(true);
    setInput('');
    setErrors(0);
    setTimeLeft(duration);
    setFinished(false);
    setShowResult(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const resetTest = () => {
    setStarted(false);
    setFinished(false);
    setInput('');
    setErrors(0);
    setWpm(0);
    setCpm(0);
    setAccuracy(100);
    setTimeLeft(duration);
    setShowResult(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const calculateStats = useCallback((value: string) => {
    const timeElapsed = duration - timeLeft;
    const minutes = timeElapsed / 60 || 1 / 60;
    const words = value.trim().split(/\s+/).length;
    const currentWpm = Math.round(words / minutes) || 0;
    const currentCpm = Math.round(value.length / minutes) || 0;
    let errorCount = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] !== targetChars[i]) errorCount++;
    }
    const totalTyped = value.length || 1;
    const currentAccuracy = +(((totalTyped - errorCount) / totalTyped) * 100).toFixed(2);
    setWpm(currentWpm);
    setCpm(currentCpm);
    setErrors(errorCount);
    setAccuracy(Math.max(0, currentAccuracy));
  }, [duration, timeLeft, targetChars]);

  const finish = useCallback((value: string) => {
    setFinished((alreadyFinished) => {
      if (alreadyFinished) return true;
      if (intervalRef.current) clearInterval(intervalRef.current);
      calculateStats(value);
      setShowResult(true);
      return true;
    });
  }, [calculateStats]);

  useEffect(() => {
    if (started && !finished && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            finish(inputRef.current?.value || '');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [started, finished, timeLeft, finish]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!started) setStarted(true);
    const value = e.target.value;
    if (value.length > targetChars.length) return;
    setInput(value);
    calculateStats(value);
    if (value === target) {
      finish(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      resetTest();
    }
  };

  const submitScore = async (formData: FormData) => {
    formData.append('textId', text.id);
    formData.append('duration', String(duration));
    formData.append('wpm', String(wpm));
    formData.append('accuracy', String(accuracy));
    formData.append('cpm', String(cpm));
    formData.append('errors', String(errors));
    startTransition(async () => {
      await saveScore(formData);
      router.push('/leaderboard');
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{text.title}</h1>
          <p className="text-sm text-muted-foreground">{text.category} • {target.length} belgi</p>
        </div>
        <div className="flex items-center gap-3">
          <Select
            value={String(duration)}
            onChange={(e) => {
              resetTest();
              setDuration(Number(e.target.value));
            }}
            options={DURATIONS.map((d) => ({ value: String(d), label: `${d} soniya` }))}
          />
          <Select
            value={text.id}
            onChange={(e) => router.push(`/test/${e.target.value}`)}
            options={texts.map((t) => ({ value: t.id, label: t.title }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatBox label="Vaqt" value={`${timeLeft}s`} />
        <StatBox label="WPM" value={String(wpm)} />
        <StatBox label="CPM" value={String(cpm)} />
        <StatBox label="Aniqlik" value={`${accuracy}%`} />
      </div>

      <Card className="relative">
        <CardContent className="p-6">
          <div
            className="min-h-[160px] cursor-text whitespace-pre-wrap font-mono text-lg leading-loose"
            onClick={() => inputRef.current?.focus()}
          >
            {targetChars.map((char, i) => {
              let state = 'pending';
              if (i < input.length) {
                state = input[i] === char ? 'correct' : 'incorrect';
              } else if (i === input.length && started && !finished) {
                state = 'current';
              }
              return (
                <span key={i} className={`char ${state}`}>
                  {char}
                </span>
              );
            })}
          </div>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            disabled={finished}
            className="sr-only"
            autoFocus
            aria-label="Yozish maydoni"
          />
        </CardContent>
      </Card>

      <div className="flex justify-center gap-3">
        {!started || finished ? (
          <Button onClick={startTest} size="lg" disabled={started && !finished}>
            {finished ? 'Qayta boshlash' : 'Boshlash'}
          </Button>
        ) : (
          <Button onClick={resetTest} variant="outline" size="lg">
            Tozalash (Esc)
          </Button>
        )}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Yozishni boshlash uchun matnga bosing yoki Boshlash tugmasini bosing. Tamomlagach natijani saqlang.
      </p>

      {showResult && (
        <ResultModal
          wpm={wpm}
          cpm={cpm}
          accuracy={accuracy}
          errors={errors}
          duration={duration}
          nickname={nickname}
          setNickname={setNickname}
          onSubmit={submitScore}
          isPending={isPending}
        />
      )}
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-4 text-center">
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
    </div>
  );
}
