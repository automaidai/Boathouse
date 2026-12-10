export const runtime = 'nodejs';
export const maxDuration = 30;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const berlinDate = new Intl.DateTimeFormat('sv-SE', {
 timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit'
});
const berlinTime = new Intl.DateTimeFormat('sv-SE', {
 timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
 hour: '2-digit', minute: '2-digit', second: '2-digit'
});

function isDate(value) {
 if (typeof value !== 'string' || !datePattern.test(value)) return false;
 const date = new Date(value + 'T12:00:00Z');
 return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value;
}

function response(data, status) {
 return Response.json(data, {status, headers: {'Cache-Control': 'no-store'}});
}

export async function POST(request) {
 const origin = request.headers.get('origin');
 if (origin !== request.nextUrl.origin || request.headers.get('sec-fetch-site') === 'cross-site') {
  return response({error:'origin'}, 403);
 }
 if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
  return response({error:'invalid'}, 415);
 }
 const raw = await request.text();
 if (raw.length > 7000) return response({error:'invalid'}, 413);
 let body;
 try {
  body = JSON.parse(raw);
 } catch {
  return response({error:'invalid'}, 400);
 }
 if (!body || typeof body !== 'object' || body.website) {
  return response({error:'invalid'}, 400);
 }
 const {arrival, departure, guests, requestId} = body;
 const name = typeof body.name === 'string' ? body.name.trim() : '';
 const email = typeof body.email === 'string' ? body.email.trim() : '';
 const message = typeof body.message === 'string' ? body.message.trim() : '';
 const now = new Date();
 if (!isDate(arrival) || !isDate(departure) || arrival < berlinDate.format(now) || departure <= arrival ||
     !Number.isInteger(guests) || guests < 1 || guests > 8 || !name || name.length > 100 ||
     /[\x00-\x1f\x7f]/.test(name) || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
     message.length > 700 || typeof requestId !== 'string' || !requestIdPattern.test(requestId)) {
  return response({error:'invalid'}, 400);
 }
 const {BOATHOUSE_BOOKING_WEBHOOK: endpoint, BOATHOUSE_BOOKING_API_KEY: apiKey} = process.env;
 if (!endpoint || !apiKey) return response({error:'unavailable'}, 503);
 try {
  const result = await fetch(endpoint, {
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({apiKey, requestId, receivedAt:berlinTime.format(now), arrival, departure, guests, name, email, message}),
   cache:'no-store',
   redirect:'error',
   signal:AbortSignal.timeout(20000)
  });
  if (!result.ok || (await result.json()).ok !== true) return response({error:'unavailable'}, 503);
  return response({ok:true}, 200);
 } catch {
  return response({error:'unavailable'}, 503);
 }
}
