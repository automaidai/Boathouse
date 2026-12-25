'use client';

import {useRef, useState} from 'react';

export default function AccessGate({returnTo}) {
 const [code, setCode] = useState('');
 const [pending, setPending] = useState(false);
 const [error, setError] = useState('');
 const input = useRef(null);
 const busy = useRef(false);

 async function unlock(value) {
  if (value.length !== 6 || busy.current) return;
  busy.current = true;
  setPending(true);
  setError('');
  try {
   const response = await fetch('/api/access', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({code:value})});
   const result = await response.json();
   if (!response.ok) throw new Error(result.error || 'Bitte versucht es noch einmal.');
   window.location.assign(returnTo);
  } catch (problem) {
   setError(problem.message === 'Failed to fetch' ? 'Keine Verbindung. Bitte versucht es noch einmal.' : problem.message);
   setCode('');
   busy.current = false;
   setPending(false);
   requestAnimationFrame(() => input.current?.focus());
  }
 }
 function update(event) {
  const value = event.target.value.replace(/\D/g, '').slice(0, 6);
  setCode(value);
  setError('');
  if (value.length === 6) unlock(value);
 }
 return <div className="access-screen">
  <div className="access-background" aria-hidden="true">
   <div className="access-background-nav"><img src="/images/logo-weiss.png" alt=""/><span>Das Haus　 Galerie　 Umgebung　 Verfügbarkeit　 Kontakt</span></div>
   <div className="access-background-copy"><p>BERLIN · NEU VENEDIG</p><div>Eure Auszeit<br/><em>am Wasser.</em></div><span>Ein ganzes Haus. Ein eigener Steg. Eure Zeit.</span></div>
  </div>
  <section className="access-card" aria-labelledby="access-heading">
   <img className="access-logo" src="/images/logo-weiss.png" width="1681" height="371" alt="Boathouse Neu Venedig"/>
   <svg className="access-lock" aria-hidden="true" width="23" height="26" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="4" y="12" width="16" height="13" rx="4"/><path d="M7 12V8a5 5 0 0 1 10 0v4M12 17v3"/></svg>
   <h1 id="access-heading">Willkommen am Wasser.</h1>
   <p className="access-instruction" id="access-instruction">Gebt euren Zugangscode ein.</p>
   <form onSubmit={event => {event.preventDefault(); unlock(code);}}>
    <label className="sr-only" htmlFor="access-code">Sechsstelliger Zugangscode</label>
    <div className={'access-code' + (error ? ' has-error' : '') + (pending ? ' is-pending' : '')}>
     <div className="access-digits" aria-hidden="true">{Array.from({length:6}, (_, i) => <span className={code[i] ? 'filled' : ''} key={i}>{code[i] ? '●' : ''}</span>)}</div>
     <input ref={input} id="access-code" name="code" type="password" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} value={code} onChange={update} disabled={pending} autoFocus required aria-describedby="access-instruction access-status" aria-invalid={Boolean(error)}/>
    </div>
    <p id="access-status" className={'access-status' + (error ? ' access-error' : '')} role="status">{pending ? 'Einen Moment …' : error || '\u00a0'}</p>
    <button className="btn primary access-submit" type="submit" disabled={pending || code.length !== 6}>{pending ? 'Wird geöffnet …' : 'Öffnen'}<span aria-hidden="true">→</span></button>
   </form>
  </section>
 </div>;
}
