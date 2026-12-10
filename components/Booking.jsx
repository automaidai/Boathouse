'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {site} from '../lib/site';

function dayAfter(value) {
 const date = new Date(value + 'T12:00:00Z');
 if (!Number.isFinite(+date)) return '';
 date.setUTCDate(date.getUTCDate() + 1);
 return date.toISOString().slice(0, 10);
}

const berlinDate = () => new Intl.DateTimeFormat('sv-SE', {
 timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());
const blank = {arrival:'', departure:'', guests:'2', name:'', email:'', message:'', website:''};
const subject = 'Buchungsanfrage · Boathouse Neu Venedig';
const mail = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject);

export default function Booking() {
 const [today, setToday] = useState('');
 const [data, setData] = useState(blank);
 const [sending, setSending] = useState(false);
 const [sent, setSent] = useState(false);
 const [error, setError] = useState('');
 const receipt = useRef(null);
 const requestId = useRef(null);
 const submitting = useRef(false);
 const arrivalInput = useRef(null);
 const departureInput = useRef(null);

 useEffect(() => { setToday(berlinDate()); }, []);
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
  submitting.current = true;
  setSending(true);
  try {
   requestId.current ??= crypto.randomUUID();
   const response = await fetch('/api/booking', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...data, guests:Number(data.guests), requestId:requestId.current})
   });
   if (!response.ok || (await response.json()).ok !== true) throw new Error('booking_delivery');
   setData(blank);
   requestId.current = null;
   setSent(true);
  } catch {
   setError('Die Anfrage konnte nicht bestätigt werden. Versucht es bitte noch einmal oder schreibt uns direkt per E-Mail.');
  } finally {
   setSending(false);
   submitting.current = false;
  }
 }

 return <div className="booking-layout">
  <div className="pane">
   <h2>Euer Wunschtermin</h2>
   <p id="booking-info">Schickt uns eure Reisedaten. Wir melden uns per E-Mail mit Preis und Verfügbarkeit.</p>
   <noscript><p>Ohne JavaScript könnt ihr <a href={mail}>direkt eine E-Mail schreiben</a>. Gebt bitte Reisedaten und Gästezahl an.</p></noscript>
   {/* Inputs are deliberately unnamed: native form navigation must never include inquiry data. */}
   {sent ? <section className="draft" aria-labelledby="booking-receipt">
    <h3 id="booking-receipt" ref={receipt} tabIndex={-1}>Eure Anfrage ist angekommen</h3>
    <p>Wir melden uns per E-Mail bei euch.</p>
    <button className="btn secondary" type="button" onClick={()=>setSent(false)}>Weitere Anfrage stellen</button>
   </section> : <form className="booking-form" onSubmit={send} aria-describedby="booking-info">
    <fieldset disabled={!today || sending}>
     <legend className="sr-only">Reisedaten und Gästedaten</legend>
     <div className="form-grid">
      <label htmlFor="booking-arrival">Anreise<span className="date-control"><input ref={arrivalInput} id="booking-arrival" type="date" min={today || undefined} required value={data.arrival} onChange={update}/></span></label>
      <label htmlFor="booking-departure">Abreise<span className="date-control"><input ref={departureInput} id="booking-departure" type="date" min={dayAfter(data.arrival || today) || undefined} required value={data.departure} onChange={update}/></span></label>
     </div>
     <div className="form-field"><label htmlFor="booking-guests">Gäste</label><select id="booking-guests" value={data.guests} onChange={update}>{Array.from({length:8},(_,i)=><option value={i+1} key={i}>{i+1}</option>)}</select></div>
     <div className="form-grid">
      <label htmlFor="booking-name">Name<input id="booking-name" type="text" autoComplete="name" required maxLength={100} value={data.name} onChange={update}/></label>
      <label htmlFor="booking-email">E-Mail<input id="booking-email" type="email" autoComplete="email" required maxLength={254} value={data.email} onChange={update}/></label>
     </div>
     <label htmlFor="booking-message"><span>Extras oder Fragen <span className="muted">(optional)</span></span><textarea id="booking-message" rows={3} maxLength={700} value={data.message} onChange={update} placeholder="Zum Beispiel: Ist der Whirlpool für unseren Termin verfügbar?"/></label>
     <div hidden><label htmlFor="booking-website">Website<input id="booking-website" type="text" autoComplete="off" tabIndex={-1} value={data.website} onChange={update}/></label></div>
     {error && <p role="alert" className="form-error">{error}</p>}
     <button type="submit" className="btn primary">{sending ? 'Wird gesendet …' : 'Anfrage absenden'} <span aria-hidden="true">→</span></button>
    </fieldset>
   </form>}
  </div>
  <aside className="pane booking-side">
   <p className="eyebrow">DIREKTER KONTAKT</p>
   <h2>Lieber direkt schreiben?</h2>
   <a className="text-link" href={mail}>{site.email}</a>
   <a className="text-link" href={site.wa} target="_blank" rel="noreferrer">WhatsApp öffnen <span aria-hidden="true">↗</span></a>
   <p className="small">Die Anfrage reserviert keinen Termin. Ihr erhaltet von uns eine Rückmeldung zu Preis, Verfügbarkeit und Bedingungen.</p>
   <p className="small"><Link href="/datenschutz#kontakt">Datenschutz zur Kontaktaufnahme</Link></p>
  </aside>
 </div>;
}
