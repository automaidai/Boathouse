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
const dateLabel = value => value.split('-').reverse().join('.');
const blank = {arrival:'', departure:'', guests:'2', message:''};
const subject = 'Buchungsanfrage · Boathouse Neu Venedig';
const mail = 'mailto:' + site.email + '?subject=' + encodeURIComponent(subject);

export default function Booking() {
 const [today, setToday] = useState('');
 const [data, setData] = useState(blank);
 const [draft, setDraft] = useState('');
 const [notice, setNotice] = useState('');
 const [error, setError] = useState('');
 const draftHeading = useRef(null);
 const arrivalInput = useRef(null);
 const departureInput = useRef(null);

 useEffect(() => { setToday(berlinDate()); }, []);
 useEffect(() => { if (draft) draftHeading.current?.focus(); }, [draft]);

 function update(event) {
  const {id, value} = event.target;
  const key = id.replace('booking-', '');
  setData(old => ({
   ...old, [key]: value,
   ...(key === 'arrival' && value && old.departure <= value ? {departure:''} : {})
  }));
  setDraft(''); setNotice(''); setError('');
 }

 function prepare(event) {
  event.preventDefault();
  setError(''); setNotice('');
  if (!today) return;
  const {arrival, departure, guests, message} = data;
  if (!arrival || arrival < berlinDate()) {
   setDraft(''); setError('Bitte wählt eine Anreise ab heute.'); arrivalInput.current?.focus(); return;
  }
  if (!departure || departure <= arrival) {
   setDraft(''); setError('Die Abreise muss nach der Anreise liegen.'); departureInput.current?.focus(); return;
  }
  const lines = [
   'Hallo Boathouse-Team,', '', 'wir interessieren uns für einen Aufenthalt.', '',
   'Anreise: ' + dateLabel(arrival), 'Abreise: ' + dateLabel(departure), 'Gäste: ' + guests
  ];
  if (message.trim()) lines.push('', message.trim());
  lines.push('', 'Viele Grüße');
  const next = lines.join('\n');
  if (next === draft) draftHeading.current?.focus();
  else setDraft(next);
 }

 return <div className="booking-layout">
  <div className="pane">
   <h2>Euer Wunschtermin</h2>
   <p id="booking-info">Die Website sendet keine Angaben. Ihr prüft den Entwurf und schickt die E-Mail selbst ab.</p>
   <noscript><p>Ohne JavaScript könnt ihr <a href={mail}>direkt eine E-Mail schreiben</a>. Gebt bitte Reisedaten und Gästezahl an.</p></noscript>
   {/* Inputs are deliberately unnamed: native form navigation must never include inquiry data. */}
   <form className="booking-form" onSubmit={prepare} aria-describedby="booking-info">
    <fieldset disabled={!today}>
     <legend className="sr-only">Reisedaten und Gästedaten</legend>
     <div className="form-grid">
      <label htmlFor="booking-arrival">Anreise<span className="date-control"><input ref={arrivalInput} id="booking-arrival" type="date" min={today || undefined} required value={data.arrival} onChange={update}/></span></label>
      <label htmlFor="booking-departure">Abreise<span className="date-control"><input ref={departureInput} id="booking-departure" type="date" min={dayAfter(data.arrival || today) || undefined} required value={data.departure} onChange={update}/></span></label>
     </div>
     <div className="form-field"><label htmlFor="booking-guests">Gäste</label><select id="booking-guests" value={data.guests} onChange={update}>{Array.from({length:8},(_,i)=><option value={i+1} key={i}>{i+1}</option>)}</select></div>
     <label htmlFor="booking-message"><span>Extras oder Fragen <span className="muted">(optional)</span></span><textarea id="booking-message" rows={3} maxLength={700} value={data.message} onChange={update} placeholder="Zum Beispiel: Ist der Whirlpool für unseren Termin verfügbar?"/></label>
     {error && <p role="alert" className="form-error">{error}</p>}
     <button type="submit" className="btn primary">Anfrage vorbereiten <span aria-hidden="true">→</span></button>
    </fieldset>
   </form>
   {draft && <section className="draft" aria-labelledby="draft-title">
    <h3 id="draft-title" ref={draftHeading} tabIndex={-1}>Eure Anfrage ist vorbereitet</h3>
    <p>Noch nicht gesendet. Öffnet eure E-Mail-App oder kopiert den Text in euer Webmail.</p>
    <textarea aria-label="Text der Buchungsanfrage" readOnly value={draft} rows={8}/>
    <div className="actions">
     <a className="btn primary" href={mail + '&body=' + encodeURIComponent(draft)}>E-Mail öffnen <span aria-hidden="true">→</span></a>
     <button type="button" className="btn secondary" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setNotice('Text kopiert.');}catch{setNotice('Bitte markiert und kopiert den Text oben.');}}}>Text kopieren</button>
    </div>
    <p className="small" role="status">{notice}</p>
   </section>}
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
