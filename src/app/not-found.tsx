import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="mt-4 text-lg text-muted-foreground">Sahifa topilmadi.</p>
      <Link href="/" className="mt-6">
        <Button>Bosh sahifaga qaytish</Button>
      </Link>
    </div>
  );
}
