import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

const PUBLIC_PATHS = new Set(['/', '/login', '/leaderboard', '/api', '/_next', '/favicon.ico']);

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth?.user?.email;
  const role = req.auth?.user?.role;
  const pathname = nextUrl.pathname;

  const isApiAuthRoute = pathname.startsWith('/api/auth');
  const isAuthRoute = pathname === '/login';
  const isDashboard = pathname.startsWith('/dashboard');

  if (isApiAuthRoute) return;

  if (!isLoggedIn && isDashboard) {
    return NextResponse.redirect(new URL('/login', nextUrl));
  }

  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL('/dashboard', nextUrl));
  }

  if (isDashboard && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', nextUrl));
  }
});

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|public|api/auth).*)'],
};
