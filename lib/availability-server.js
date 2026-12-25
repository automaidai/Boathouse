import {parseAvailability} from './availability.mjs';

// This module is used only by server routes. The source URL is never sent to browsers.
export async function getAvailability() {
 const endpoint = process.env.BOATHOUSE_AVAILABILITY_URL;
 if (!endpoint) throw new Error('availability_unconfigured');
 const url = new URL(endpoint);
 if (url.protocol !== 'https:' || url.hostname !== 'script.google.com' || !url.pathname.startsWith('/macros/s/') || !url.pathname.endsWith('/exec')) throw new Error('availability_source');
 const result = await fetch(url, {cache:'no-store', signal:AbortSignal.timeout(10000)});
 if (!result.ok) throw new Error('availability_unavailable');
 return parseAvailability(await result.json());
}
