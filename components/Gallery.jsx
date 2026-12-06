'use client';
import {useEffect,useRef,useState} from 'react';
import Picture from './Picture';
import {images} from '../lib/site';

const filters = ['Alle','Haus','Draußen','Umgebung','Stimmungsbilder'];
const order = ['wohnkueche','garten','schlafzimmer','duschbad','eingang','badewanne','schlafzimmer-dach','kanal','mueggelsee','see-stimmung','wasser-abend'];
const note = category => category === 'Stimmungsbilder' ? 'Stimmungsbild · kein Foto der Unterkunft' : category;

export default function Gallery() {
 const [filter,setFilter] = useState('Alle');
 const [position,setPosition] = useState(null);
 const dialog = useRef(null), opener = useRef(null);
 const current = order.filter(id => filter==='Alle' || images[id][1] === filter);
 const active = position === null ? null : current[position];
 useEffect(() => { if (active && !dialog.current.open) dialog.current.showModal(); }, [active]);
 function move(amount) {
  setPosition(index => index === null ? null : (index + amount + current.length) % current.length);
 }
 function close() { setPosition(null); opener.current?.focus(); }

 return <>
  <div className="gallery-tools">
   <div className="filterbar" role="group" aria-label="Fotogalerie filtern">
    {filters.map(item => <button type="button" className={'filter '+(item===filter?'on':'')} aria-pressed={item===filter}
     aria-controls="galeriefotos" onClick={()=>setFilter(item)} key={item}>{item}</button>)}
   </div>
   <p className="gallery-meta" role="status">{current.length} {current.length===1?'Foto':'Fotos'}</p>
  </div>
  <div id="galeriefotos" className="gallery-grid">
   {current.map((id,index) => <button type="button" className="gallery-card" onClick={event=>{opener.current=event.currentTarget;setPosition(index)}}
    key={id} aria-label={images[id][0]+' vergrößern'} aria-describedby={'caption-'+id} aria-haspopup="dialog">
    <span className="gallery-media"><Picture id={id} alt="" sizes="(max-width:570px) 46vw, (max-width:760px) 45vw, 390px"/></span>
    <span><span>{images[id][0]}<small id={'caption-'+id}>{note(images[id][1])}</small></span><b aria-hidden="true">↗</b></span>
   </button>)}
  </div>
  <dialog ref={dialog} className="lightbox" aria-label="Fotoansicht" onClose={close}
   onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close()}}
   onKeyDown={event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();move(event.key==='ArrowLeft'?-1:1)}}}>
   {active && <div className="lightbox-inner">
    <button type="button" className="icon-btn close" onClick={()=>dialog.current?.close()} aria-label="Fotoansicht schließen">×</button>
    <div className="lightbox-image"><Picture id={active} sizes="(max-width:940px) 95vw, 900px" loading="eager"/></div>
    <div className="lightbox-controls">
     <button type="button" className="icon-btn" onClick={()=>move(-1)} disabled={current.length<2} aria-label="Vorheriges Foto">←</button>
     <p aria-live="polite">{images[active][0]}<small>{note(images[active][1])} · {position+1} von {current.length}</small></p>
     <button type="button" className="icon-btn" onClick={()=>move(1)} disabled={current.length<2} aria-label="Nächstes Foto">→</button>
    </div>
   </div>}
  </dialog>
 </>;
}
