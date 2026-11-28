import { NextRequest, NextResponse } from 'next/server';
import { createPanelToken, PANEL_COOKIE_NAME } from './src/panelAuth';
import { resolveCountry, DEFAULT_COUNTRY } from './src/lib/currency';

const COUNTRY_COOKIE = 'country';
const COUNTRY_HEADER = 'x-country';

function countryCookie(country: string) {
  return {
    path: '/',
    maxAge: 60 * 60 * 24 * 30,
    sameSite: 'lax' as const,
    httpOnly: false,
    secure: process.env.NODE_ENV === 'production',
  };
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Détection pays (override ?country=XX prioritaire pour tests locaux)
  const override = resolveCountry(request.nextUrl.searchParams.get('country'));
  const geo = resolveCountry(request.headers.get('x-vercel-ip-country'));
  const country = override ?? geo ?? DEFAULT_COUNTRY;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(COUNTRY_HEADER, country);

  const isPanel = pathname === '/panel' || pathname.startsWith('/panel/');

  // Auth panel : comportement inchangé, uniquement sous /panel/*
  if (isPanel && pathname !== '/panel/login') {
    const password = process.env.PASSWORD;
    if (!password) {
      return new NextResponse('Panel non configuré.', {
        status: 503,
        headers: { 'Cache-Control': 'no-store' },
      });
    }

    const suppliedToken = request.cookies.get(PANEL_COOKIE_NAME)?.value;
    const expectedToken = await createPanelToken(password);
    if (suppliedToken !== expectedToken) {
      const redirect = NextResponse.redirect(new URL('/panel/login', request.url));
      redirect.cookies.set(COUNTRY_COOKIE, country, countryCookie(country));
      return redirect;
    }

    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set('Cache-Control', 'private, no-store');
    response.cookies.set(COUNTRY_COOKIE, country, countryCookie(country));
    return response;
  }

  // Pages publiques : pose le cookie pays + header pour la même requête
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.cookies.set(COUNTRY_COOKIE, country, countryCookie(country));
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};