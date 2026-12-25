export function isDate(value) {
 if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
 const date = new Date(value + 'T12:00:00Z');
 return Number.isFinite(+date) && date.toISOString().slice(0, 10) === value;
}

export function berlinToday() {
 return new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Berlin', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date());
}

export function addDays(value, days = 1) {
 if (!isDate(value)) return '';
 const date = new Date(value + 'T12:00:00Z');
 date.setUTCDate(date.getUTCDate() + days);
 return date.toISOString().slice(0, 10);
}

export function overlaps(arrival, departure, intervals) {
 return intervals.some(stay => arrival < stay.departure && departure > stay.arrival);
}

export function isBlocked(day, intervals) {
 return intervals.some(stay => day >= stay.arrival && day < stay.departure);
}

export function validStay(arrival, departure, intervals, today) {
 return isDate(arrival) && isDate(departure) && arrival >= today && departure > arrival && !overlaps(arrival, departure, intervals);
}

export function parseAvailability(payload) {
 if (payload?.ok !== true || !Array.isArray(payload.intervals) || payload.intervals.length > 10000) throw new Error('availability_invalid');
 const intervals = payload.intervals.map(stay => {
  if (!isDate(stay?.arrival) || !isDate(stay?.departure) || stay.departure <= stay.arrival) throw new Error('availability_invalid');
  return {arrival:stay.arrival, departure:stay.departure};
 });
 return {intervals, updatedAt:new Date().toISOString(), today:berlinToday()};
}
