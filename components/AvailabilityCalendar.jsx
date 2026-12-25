'use client';

import {useState} from 'react';
import {isBlocked, overlaps, validStay} from '../lib/availability.mjs';

const monthFormat = new Intl.DateTimeFormat('de-DE', {month:'long', year:'numeric', timeZone:'UTC'});
const dayFormat = new Intl.DateTimeFormat('de-DE', {weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const weekdays = ['Mo','Di','Mi','Do','Fr','Sa','So'];
const toDate = value => new Date(value + 'T12:00:00Z');

export default function AvailabilityCalendar({today, availability, loading, failure, arrival, departure, onSelect, onRetry, disabled}) {
 const [offset, setOffset] = useState(0);
 const [notice, setNotice] = useState('');
 const intervals = availability?.intervals || [];
 const ready = Boolean(availability && !loading && !failure);
 const base = today ? toDate(today) : new Date('2000-01-01T12:00:00Z');
 const firstMonth = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + offset, 1, 12));

 function choose(day) {
  setNotice('');
  if (!arrival || departure || day <= arrival) {
   if (!isBlocked(day, intervals)) onSelect(day, '');
   return;
  }
  if (overlaps(arrival, day, intervals)) {
   setNotice('In diesem Zeitraum liegen belegte Nächte. Bitte wählt einen durchgehend freien Zeitraum.');
   return;
  }
  onSelect(arrival, day);
 }

 return <section className="pane availability" aria-labelledby="availability-title" aria-busy={loading}>
  <div className="availability-heading">
   <div><p className="eyebrow">EURE ZEIT AM WASSER</p><h1 id="availability-title">Platz für eine Auszeit.</h1><p className="small">Wählt zuerst eure Anreise, dann eure Abreise.</p></div>
   <div className="calendar-controls" aria-label="Kalendermonate wechseln">
    <button className="icon-btn" type="button" aria-label="Vorheriger Monat" disabled={offset === 0 || disabled || !today} onClick={()=>setOffset(old=>Math.max(0,old-1))}>‹</button>
    <button className="icon-btn" type="button" aria-label="Nächster Monat" disabled={disabled || !today} onClick={()=>setOffset(old=>old+1)}>›</button>
   </div>
  </div>
  <div className="calendar-legend" aria-label="Legende"><span><i className="legend-free"/>Verfügbar</span><span><i className="legend-booked"/>Belegt</span><span><i className="legend-selected"/>Eure Auswahl</span></div>
  <p className="sr-only" aria-live="polite">{today ? 'Kalender ab ' + monthFormat.format(firstMonth) : 'Kalender wird geladen'}</p>
  {!today ? <p role="status" className="calendar-message">Kalender wird geladen …</p> : <div className={'calendar-months' + (!ready ? ' calendar-not-ready' : '')}>
   {Array.from({length:4}, (_, index)=>{
    const date = new Date(Date.UTC(firstMonth.getUTCFullYear(), firstMonth.getUTCMonth()+index, 1, 12));
    const year = date.getUTCFullYear(), month = date.getUTCMonth();
    const start = (date.getUTCDay()+6)%7;
    const count = new Date(Date.UTC(year,month+1,0)).getUTCDate();
    return <section className="calendar-month" key={date.toISOString()} aria-labelledby={'calendar-month-'+index}>
     <h3 id={'calendar-month-'+index}>{monthFormat.format(date)}</h3>
     <div className="calendar-weekdays" aria-hidden="true">{weekdays.map(day=><span key={day}>{day}</span>)}</div>
     <div className="calendar-days">
      {Array.from({length:start},(_,i)=><span key={'blank'+i} aria-hidden="true"/>)}
      {Array.from({length:count},(_,i)=>{
       const day = `${year}-${String(month+1).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`;
       const past = day < today;
       const booked = isBlocked(day,intervals);
       const canDepart = ready && arrival && !departure && validStay(arrival,day,intervals,today);
       const selected = day === arrival || day === departure;
       const inRange = arrival && departure && day > arrival && day < departure;
       const label = !ready ? 'Verfügbarkeit noch nicht geladen' : past ? 'Vergangen' : canDepart && booked ? 'Als Abreise möglich; ab dieser Nacht belegt' : booked ? 'Belegt' : 'Verfügbar';
       return <button type="button" key={day} className={'calendar-day '+(past?'past':!ready?'unknown':booked?'booked':'free')+(selected?' selected':'')+(inRange?' in-range':'')+(canDepart&&booked?' departure-possible':'')}
        disabled={disabled || !ready || past || (booked && !canDepart)} aria-pressed={Boolean(selected || inRange)}
        aria-label={`${dayFormat.format(toDate(day))}: ${label}${day===arrival?', Anreise ausgewählt':''}${day===departure?', Abreise ausgewählt':''}`}
        aria-current={day===today?'date':undefined} onClick={()=>choose(day)}>{i+1}</button>;
      })}
     </div>
    </section>;
   })}
  </div>}
  <div className="calendar-status" role="status">
   {loading ? <p>Verfügbarkeit wird geprüft …</p> : failure ? <p>Die Verfügbarkeit ist gerade nicht abrufbar. <button className="calendar-text-button" type="button" onClick={onRetry}>Erneut versuchen</button></p> : ready ? <p>{arrival && !departure ? 'Anreise ausgewählt. Jetzt die Abreise anklicken.' : arrival && departure ? 'Euer Zeitraum ist ausgewählt. Ergänzt unten eure Kontaktdaten.' : 'Die Farben zeigen die verfügbaren und belegten Nächte.'}</p> : null}
   {notice && <p className="form-error">{notice}</p>}
  </div>
  <div className="calendar-footnote"><p>Der Abreisetag zählt nicht als Übernachtung. Eine Anreise am Abreisetag anderer Gäste ist möglich.</p>{(arrival || departure) && <button className="calendar-text-button" type="button" disabled={disabled} onClick={()=>{onSelect('','');setNotice('');}}>Auswahl zurücksetzen</button>}</div>
 </section>;
}
