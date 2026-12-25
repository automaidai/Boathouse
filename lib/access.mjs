import {createHmac, timingSafeEqual} from 'node:crypto';

export const accessCookie = 'boathouse_access';
export const accessLifetime = 60 * 60 * 24 * 30;

function signature(payload) {
 const secret = process.env.BOATHOUSE_ACCESS_SECRET;
 if (!secret || !process.env.BOATHOUSE_ACCESS_CODE) return '';
 return createHmac('sha256', secret).update(process.env.BOATHOUSE_ACCESS_CODE + ':' + payload).digest('base64url');
}
export function matchesAccessCode(code) {
 const expected = process.env.BOATHOUSE_ACCESS_CODE;
 if (!expected || typeof code !== 'string' || !/^\d{6}$/.test(code)) return false;
 const a = Buffer.from(code), b = Buffer.from(expected);
 return a.length === b.length && timingSafeEqual(a, b);
}
export function createAccessToken(now = Date.now()) {
 const payload = String(Math.floor(now / 1000) + accessLifetime);
 const signed = signature(payload);
 if (!signed) throw new Error('Access configuration missing');
 return payload + '.' + signed;
}
export function validAccessToken(token, now = Date.now()) {
 if (typeof token !== 'string' || token.length > 100) return false;
 const [payload, signed, extra] = token.split('.');
 if (extra !== undefined || !/^\d+$/.test(payload || '') || !signed) return false;
 const expiry = Number(payload), seconds = Math.floor(now / 1000);
 if (expiry <= seconds || expiry > seconds + accessLifetime) return false;
 const expected = signature(payload);
 if (!expected) return false;
 const a = Buffer.from(signed), b = Buffer.from(expected);
 return a.length === b.length && timingSafeEqual(a, b);
}
export function safeReturnPath(value) {
 return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !/[\\\r\n]/.test(value) && !value.startsWith('/zugang') && !value.startsWith('/api/') ? value : '/';
}
