import {NextResponse} from 'next/server';
import {accessCookie, validAccessToken} from './lib/access.mjs';

export function proxy(request) {
 const path = request.nextUrl.pathname;
 let response;
 if (path === '/robots.txt') {
  response = new NextResponse('User-agent: *\nDisallow: /\n', {headers:{'Content-Type':'text/plain'}});
 } else if (path === '/api/access' || path === '/zugang') {
  response = NextResponse.next();
 } else if (validAccessToken(request.cookies.get(accessCookie)?.value)) {
  response = NextResponse.next();
 } else if (path.startsWith('/api/')) {
  response = NextResponse.json({error:'Zugangscode erforderlich.'}, {status:401});
 } else {
  const url = request.nextUrl.clone();
  url.pathname = '/zugang';
  url.search = '';
  url.searchParams.set('next', path + request.nextUrl.search);
  response = NextResponse.rewrite(url);
 }
 response.headers.set('Cache-Control', 'private, no-store');
 response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
 return response;
}
export const config = {matcher:['/((?!_next/static|_next/image|images/|video/|icons/|favicon.ico).*)']};
