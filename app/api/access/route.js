import {NextResponse} from 'next/server';
import {accessCookie, accessLifetime, createAccessToken, matchesAccessCode} from '../../../lib/access.mjs';

export const runtime = 'nodejs';
const attempts = new Map();
const windowMs = 15 * 60 * 1000;
function reply(body, status = 200) {
 return NextResponse.json(body, {status, headers:{'Cache-Control':'private, no-store'}});
}
export async function POST(request) {
 const origin = request.headers.get('origin');
 try {
  if (!origin || new URL(origin).host !== request.headers.get('host')) return reply({error:'Bitte die Seite neu laden.'}, 403);
 } catch { return reply({error:'Ungültige Anfrage.'}, 403); }
 if (Number(request.headers.get('content-length')) > 1024) return reply({error:'Ungültige Eingabe.'}, 400);
 const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || 'unknown';
 const now = Date.now();
 for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
 const entry = attempts.get(ip) || {count:0, until:now + windowMs};
 if (entry.count >= 10) return reply({error:'Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.'}, 429);
 let data;
 try { data = await request.json(); } catch { return reply({error:'Ungültige Eingabe.'}, 400); }
 if (!process.env.BOATHOUSE_ACCESS_CODE || !process.env.BOATHOUSE_ACCESS_SECRET) return reply({error:'Der Zugang ist gerade nicht erreichbar. Bitte später erneut versuchen.'}, 503);
 if (!matchesAccessCode(data?.code)) {
  entry.count += 1;
  attempts.set(ip, entry);
  return reply({error:'Der Code stimmt leider nicht. Versucht es noch einmal.'}, 401);
 }
 attempts.delete(ip);
 const response = reply({ok:true});
 response.cookies.set(accessCookie, createAccessToken(), {httpOnly:true, secure:process.env.NODE_ENV === 'production', sameSite:'lax', path:'/', maxAge:accessLifetime});
 return response;
}
