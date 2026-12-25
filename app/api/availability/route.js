import {getAvailability} from '../../../lib/availability-server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 15;

export async function GET() {
 try {
  return Response.json({ok:true, ...await getAvailability()}, {headers:{'Cache-Control':'no-store'}});
 } catch {
  return Response.json({error:'unavailable'}, {status:503, headers:{'Cache-Control':'no-store'}});
 }
}
