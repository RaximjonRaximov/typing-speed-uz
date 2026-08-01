'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Button } from '@/components/ui/Button';
import { Keyboard, Trophy, LayoutDashboard, LogOut, User } from 'lucide-react';

export function Navbar() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <nav className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <Keyboard className="h-5 w-5" />
          Typing Speed Uz
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="hidden hover:underline sm:inline">
            Bosh sahifa
          </Link>
          <Link href="/leaderboard" className="flex items-center gap-1 hover:underline">
            <Trophy className="h-4 w-4" />
            <span className="hidden sm:inline">Leaderboard</span>
          </Link>
          {status === 'authenticated' ? (
            <>
              <Link href="/dashboard" className="flex items-center gap-1 hover:underline">
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <span className="hidden text-muted-foreground md:inline">{session?.user?.email}</span>
              <Button variant="outline" size="sm" onClick={() => signOut({ callbackUrl: '/' })}>
                <LogOut className="h-4 w-4" />
                <span className="sr-only">Chiqish</span>
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button variant="outline" size="sm" className="gap-1">
                <User className="h-4 w-4" />
                Kirish
              </Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
