'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {site} from '../lib/site';
import AvailabilityCalendar from './AvailabilityCalendar';
import {validStay, parseAvailability} from '../lib/availability.mjs';

function dayAfter(value) {
 const date = new Date(value + 'T12:00:00Z');
 if (!Number.isFinite(+date)) return '';
 date.setUTCDate(date.getUTCDate() + 1);
 return date.toISOString().slice(0, 10);
}

const berlinDate = () => new Intl.DateTimeFormat('sv-SE', {
 timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());
const dayLabel = value => value.split('-').reverse().join('.');
const nightCount = (arrival, departure) => (
 Date.parse(departure + 'T12:00:00Z') - Date.parse(arrival + 'T12:00:00Z')
) / 86400000;
const stayLabel = (nights, guests) => `${nights} ${nights === 1 ? 'Nacht' : 'Nächte'} · ${guests} ${guests === '1' ? 'Gast' : 'Gäste'}`;
const blank = {arrival:'', departure:'', guests:'2', firstName:'', lastName:'', phone:'', email:'', message:'', website:''};
const subject = 'Buchungsanfrage · Boathouse Neu Venedig';
const mail = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject);

export default function Booking() {
 const [today, setToday] = useState('');
 const [data, setData] = useState(blank);
 const [sending, setSending] = useState(false);
 const [sent, setSent] = useState(null);
 const [error, setError] = useState('');
 const [availability, setAvailability] = useState(null);
 const [loadingAvailability, setLoadingAvailability] = useState(true);
 const [availabilityFailure, setAvailabilityFailure] = useState(false);
 const receipt = useRef(null);
 const requestId = useRef(null);
 const submitting = useRef(false);
 const arrivalInput = useRef(null);
 const departureInput = useRef(null);
 const firstNameInput = useRef(null);
 const lastNameInput = useRef(null);
 const nights = nightCount(data.arrival, data.departure);

 useEffect(() => { setToday(berlinDate()); }, []);
 useEffect(() => {
  const controller = new AbortController();
  loadAvailability(controller.signal);
  return () => controller.abort();
 }, []);

 async function loadAvailability(signal) {
  setLoadingAvailability(true);
  setAvailabilityFailure(false);
  try {
   const response = await fetch('/api/availability', {cache:'no-store', signal:signal || AbortSignal.timeout(15000)});
   if (!response.ok) throw new Error('availability');
   const fresh = parseAvailability(await response.json());
   if (signal?.aborted) return;
   setAvailability(fresh);
   setToday(fresh.today);
  } catch {
   if (!signal?.aborted) {setAvailability(null);setAvailabilityFailure(true);}
  } finally {
   if (!signal?.aborted) setLoadingAvailability(false);
  }
 }

 function selectDates(arrival, departure) {
  setData(old=>({...old, arrival, departure}));
  requestId.current = null;
  setError('');
 }
 useEffect(() => { if (sent) receipt.current?.focus(); }, [sent]);

 function update(event) {
  const {id, value} = event.target;
  const key = id.replace('booking-', '');
  setData(old => ({
   ...old, [key]: value,
   ...(key === 'arrival' && value && old.departure <= value ? {departure:''} : {})
  }));
  requestId.current = null;
  setError('');
 }

 async function send(event) {
  event.preventDefault();
  if (!today || submitting.current) return;
  setError('');
  const {arrival, departure} = data;
  if (!arrival || arrival < berlinDate()) {
   setError('Bitte wählt eine Anreise ab heute.'); arrivalInput.current?.focus(); return;
  }
  if (!departure || departure <= arrival) {
   setError('Die Abreise muss nach der Anreise liegen.'); departureInput.current?.focus(); return;
  }
  if (!availability || availabilityFailure || loadingAvailability) {
   setError('Bitte ladet zuerst die aktuelle Verfügbarkeit.'); return;
  }
  if (!validStay(arrival, departure, availability.intervals, berlinDate())) {
   setError('In eurem Zeitraum liegen belegte Nächte. Bitte wählt einen freien Zeitraum.'); arrivalInput.current?.focus(); return;
  }
  if (!data.firstName.trim() || !data.lastName.trim()) {
   setError('Bitte gebt Vor- und Nachnamen ein.');
   (data.firstName.trim() ? lastNameInput : firstNameInput).current?.focus();
   return;
  }
  submitting.current = true;
  setSending(true);
  try {
   requestId.current ??= crypto.randomUUID();
   const response = await fetch('/api/booking', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...data, guests:Number(data.guests), requestId:requestId.current})
   });
   if (response.status === 409) {
    setError('Dieser Zeitraum ist inzwischen belegt. Bitte wählt neue Reisedaten.');
    setData(old=>({...old,arrival:'',departure:''}));
    requestId.current = null;
    await loadAvailability();
    return;
   }
   if (response.status === 503) {
    await loadAvailability();
    throw new Error('booking_unavailable');
   }
   if (response.status === 400) {
    setError('Bitte prüft eure Reisedaten und Kontaktdaten.');
    return;
   }
   if (!response.ok || (await response.json()).ok !== true) throw new Error('booking_delivery');
   setSent({arrival, departure, guests:data.guests, email:data.email.trim(), nights});
   setData(blank);
   requestId.current = null;
  } catch {
   setError('Die Anfrage konnte nicht bestätigt werden. Versucht es bitte noch einmal oder schreibt uns direkt per E-Mail.');
  } finally {
   setSending(false);
   submitting.current = false;
  }
 }

 return <>
  {!sent && <AvailabilityCalendar today={today} availability={availability} loading={loadingAvailability} failure={availabilityFailure}
   arrival={data.arrival} departure={data.departure} onSelect={selectDates} onRetry={()=>loadAvailability()} disabled={sending}/>}
  <div className="booking-layout">
  <div className="pane booking-panel">
   <h2>Euer Wunschtermin</h2>
   {!sent && <p id="booking-info">Schickt uns eure Reisedaten für ein persönliches Angebot.</p>}
   <noscript><p>Ohne JavaScript könnt ihr <a href={mail}>direkt eine E-Mail schreiben</a>. Gebt bitte Reisedaten und Gästezahl an.</p></noscript>
   {/* Inputs are deliberately unnamed: native form navigation must never include inquiry data. */}
   {sent ? <section className="draft" aria-labelledby="booking-receipt">
    <h3 id="booking-receipt" ref={receipt} tabIndex={-1}>Eure Anfrage ist angekommen</h3>
    <div className="booking-trip">
     <p><strong>{dayLabel(sent.arrival)} bis {dayLabel(sent.departure)}</strong></p>
     <p>{stayLabel(sent.nights, sent.guests)}</p>
    </div>
    <p>Wir melden uns bei <strong>{sent.email}</strong>.</p>
    <button className="btn secondary" type="button" onClick={()=>setSent(null)}>Weitere Anfrage stellen</button>
   </section> : <form className="booking-form" onSubmit={send} aria-describedby="booking-info">
    <fieldset disabled={!today || sending}>
     <legend className="sr-only">Reisedaten und Gästedaten</legend>
     <section className="booking-section" aria-labelledby="booking-stay-title">
      <h3 id="booking-stay-title">Aufenthalt</h3>
      <div className="form-grid booking-travel-fields">
       <label htmlFor="booking-arrival">Anreise<span className="date-control"><input ref={arrivalInput} id="booking-arrival" type="date" min={today || undefined} required value={data.arrival} onChange={update}/></span></label>
       <label htmlFor="booking-departure">Abreise<span className="date-control"><input ref={departureInput} id="booking-departure" type="date" min={dayAfter(data.arrival || today) || undefined} required value={data.departure} onChange={update}/></span></label>
       <label htmlFor="booking-guests">Gäste<select id="booking-guests" value={data.guests} onChange={update}>{Array.from({length:8},(_,i)=><option value={i+1} key={i}>{i+1}</option>)}</select></label>
      </div>
      <div role="status">{nights > 0 && <p className="booking-trip">{stayLabel(nights,data.guests)}</p>}</div>
     </section>
     <section className="booking-section" aria-labelledby="booking-contact-title">
      <h3 id="booking-contact-title">Eure Kontaktdaten</h3>
      <div className="form-grid booking-contact-fields">
       <label htmlFor="booking-firstName">Vorname<input ref={firstNameInput} id="booking-firstName" type="text" autoComplete="given-name" required maxLength={80} value={data.firstName} onChange={update}/></label>
       <label htmlFor="booking-lastName">Name<input ref={lastNameInput} id="booking-lastName" type="text" autoComplete="family-name" required maxLength={80} value={data.lastName} onChange={update}/></label>
       <label htmlFor="booking-phone">Telefon<input id="booking-phone" type="tel" autoComplete="tel" required maxLength={40} value={data.phone} onChange={update}/></label>
       <label htmlFor="booking-email">E-Mail<input id="booking-email" type="email" autoComplete="email" required maxLength={254} value={data.email} onChange={update}/></label>
      </div>
      <label htmlFor="booking-message"><span>Extras oder Fragen <span className="muted">(optional)</span></span><textarea id="booking-message" rows={3} maxLength={700} value={data.message} onChange={update} placeholder="Zum Beispiel: Ist der Whirlpool für unseren Termin verfügbar?"/></label>
     </section>
     <div hidden><label htmlFor="booking-website">Website<input id="booking-website" type="text" autoComplete="off" tabIndex={-1} value={data.website} onChange={update}/></label></div>
     {error && <p role="alert" className="form-error">{error}</p>}
     <div className="booking-submit">
      <button type="submit" className="btn primary" disabled={!availability || availabilityFailure || loadingAvailability}>{sending ? 'Wird gesendet …' : 'Aufenthalt anfragen'} <span aria-hidden="true">→</span></button>
      <p className="small">Unverbindliche Anfrage – noch keine Buchung.</p>
      <p className="small"><Link href="/datenschutz#kontakt">Datenschutz zur Buchungsanfrage</Link></p>
     </div>
    </fieldset>
   </form>}
  </div>
  <aside className="pane booking-side">
   <div className="booking-next-steps">
   <h2>So geht es weiter</h2>
   <p>Wir prüfen euren Wunschtermin und schicken euch per E-Mail ein Angebot mit Preis und Verfügbarkeit.</p>
   <p className="small">Eure Anfrage ist unverbindlich. Erst mit unserer Bestätigung wird daraus eine Buchung.</p>
   </div>
   <div className="booking-side-contact">
    <h3>Lieber direkt schreiben?</h3>
    <a className="text-link" href={mail}>{site.email}</a>
   </div>
  </aside>
 </div></>;
}

