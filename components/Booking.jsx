'use client';
import {useState} from 'react';
import {site} from '../lib/site';
function isoAddDay(value){
 if(!value) return '';
 const d=new Date(value+'T12:00:00Z');if(Number.isNaN(+d))return '';
 d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10)
}
const berlinDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const dateLabel=s=>s.split('-').reverse().join('.');
export default function Booking(){
 const [arrival,setArrival]=useState(''),[draft,setDraft]=useState(''),[copied,setCopied]=useState(false),[copyError,setCopyError]=useState(false),[error,setError]=useState('');
 function prepare(e){
  e.preventDefault();setError('');setDraft('');setCopied(false);setCopyError(false);
  const f=new FormData(e.currentTarget),a=String(f.get('arrival')),d=String(f.get('departure')),guests=String(f.get('guests'));
  if(!a||!d||a<berlinDate()||d<=a){setError('Bitte wähle einen künftigen Aufenthalt und eine Abreise nach der Anreise.');return}
  const message=String(f.get('message')??'').trim();
  setDraft('Hallo Boathouse-Team,\n\nich interessiere mich für einen Aufenthalt.\n\nAnreise: '+dateLabel(a)+'\nAbreise: '+dateLabel(d)+'\nGäste: '+guests+'\n'+(message?'\n'+message+'\n':'')+'\nViele Grüße');
 }
 return <div className="booking-layout">
 <form className="pane booking-form" onSubmit={prepare} onChange={()=>{if(draft)setDraft('');if(error)setError('')}} aria-describedby="booking-info">
  <h2>Euer Wunschtermin</h2><p id="booking-info">Die Angaben bleiben im Browser, bis ihr die E-Mail selbst absendet.</p>
  <div className="form-grid"><label>Anreise<input name="arrival" type="date" min={berlinDate()} required value={arrival} onChange={e=>setArrival(e.target.value)}/></label><label>Abreise<input name="departure" type="date" min={isoAddDay(arrival)||undefined} required/></label></div>
  <div className="form-field"><label htmlFor="booking-guests">Gäste</label><select name="guests" id="booking-guests" defaultValue="2">{Array.from({length:8},(_,i)=><option value={i+1} key={i}>{i+1}</option>)}</select></div>
  <label>Extras oder Fragen <span className="muted">(optional)</span><textarea name="message" rows={4} maxLength={700} placeholder="Zum Beispiel: Ist der Whirlpool für unseren Termin verfügbar?"/></label>
  {error&&<p role="alert" className="form-error">{error}</p>}
  <button type="submit" className="btn primary">Anfrage vorbereiten <span aria-hidden="true">→</span></button>
  {draft&&<div className="draft" aria-live="polite"><h3>Eure Anfrage ist vorbereitet</h3><textarea aria-label="Text der Buchungsanfrage" readOnly value={draft} rows={7}/><div className="actions"><a className="btn primary" href={'mailto:'+site.email+'?subject='+encodeURIComponent('Buchungsanfrage · Boathouse Neu Venedig')+'&body='+encodeURIComponent(draft)}>E-Mail öffnen →</a><button type="button" className="btn secondary" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setCopied(true);setCopyError(false)}catch{setCopyError(true)}}}>{copied?'Kopiert':'Text kopieren'}</button></div>{copyError&&<p>Text oben markieren und manuell kopieren.</p>}</div>}
 </form><aside className="pane booking-side"><p className="eyebrow">DIREKTER KONTAKT</p><h2>Lieber persönlich?</h2><p>Schreibt uns per E-Mail oder öffnet den Boathouse-Chat in WhatsApp.</p><a className="text-link" href={'mailto:'+site.email}>{site.email}</a><a className="text-link" href={site.wa} target="_blank" rel="noreferrer">WhatsApp öffnen →</a><p className="small">Die Anfrage reserviert keinen Termin. Wir bestätigen Verfügbarkeit, Preis und Bedingungen separat.</p></aside>
 </div>
}
