'use client';

import {useEffect, useRef, useState} from 'react';
import Picture from './Picture';

const imageId = 'boathouse-lagekarte-freizeit';

export default function LocationMap() {
 const trigger = useRef(null), dialog = useRef(null), viewport = useRef(null);
 const [open, setOpen] = useState(false);
 const [zoom, setZoom] = useState(1);

 useEffect(() => {
  if (!open) return;
  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  if (!dialog.current.open) dialog.current.showModal();
  return () => { document.body.style.overflow = previousOverflow; };
 }, [open]);

 useEffect(() => {
  if (!open) return;
  const frame = requestAnimationFrame(() => {
   const area = viewport.current;
   if (area) {
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = (area.scrollHeight - area.clientHeight) / 2;
   }
  });
  return () => cancelAnimationFrame(frame);
 }, [open, zoom]);

 function closed() {
  setOpen(false);
  setZoom(1);
  trigger.current?.focus();
 }

 return <>
  <button ref={trigger} type="button" className="accommodation-location-map map-zoom-trigger"
   aria-label="Lagekarte vergrößern" aria-haspopup="dialog" aria-controls="location-map-dialog"
   aria-expanded={open} onClick={() => setOpen(true)}>
   <Picture id={imageId} alt="" sizes="(max-width:760px) 92vw, (max-width:1392px) 90vw, 1280px"/>
   <span className="map-zoom-badge" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6"/></svg></span>
  </button>
  <dialog ref={dialog} id="location-map-dialog" className="location-map-dialog"
   aria-labelledby="location-map-dialog-title" onClose={closed}
   onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
   <h2 id="location-map-dialog-title" className="sr-only">Lagekarte des Boathouse vergrößert</h2>
   <div className="map-dialog-toolbar">
    <div className="map-dialog-zoom">
     <button className="icon-btn" type="button" aria-label="Karte verkleinern" disabled={zoom <= 1} onClick={() => setZoom(value => Math.max(1, value - .5))}>−</button>
     <output className="map-zoom-level" aria-live="polite">{Math.round(zoom * 100)} %</output>
     <button className="icon-btn" type="button" aria-label="Karte weiter vergrößern" disabled={zoom >= 3} onClick={() => setZoom(value => Math.min(3, value + .5))}>+</button>
    </div>
    <button className="icon-btn" type="button" aria-label="Kartenansicht schließen" autoFocus onClick={() => dialog.current.close()}>×</button>
   </div>
   <div className="map-dialog-viewport" ref={viewport} tabIndex={0} aria-label="Vergrößerte Karte, bei Bedarf scrollen">
    {open && <div className="map-dialog-canvas" style={{width:zoom * 100 + '%', height:zoom * 100 + '%'}}>
     <img src={'/images/' + imageId + '.webp'} width="1518" height="1036" alt="Illustrierte Lagekarte des Boathouse Neu Venedig mit Freizeitmöglichkeiten" draggable={false}/>
    </div>}
   </div>
  </dialog>
 </>;
}
