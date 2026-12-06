'use client';
import {useEffect,useRef,useState} from 'react';
import Picture from './Picture';
import {images} from '../lib/site';
const filters=['Alle','Haus','Draußen','Umgebung'];
const order=['wohnkueche','garten','schlafzimmer','duschbad','eingang','badewanne','schlafzimmer-dach','kanal','mueggelsee','see-stimmung','wasser-abend'];
export default function Gallery(){
 const [filter,setFilter]=useState('Alle');
 const [position,setPosition]=useState(null);
 const dialog=useRef(null), opener=useRef(null);
 const current=order.filter(x=>filter==='Alle'||images[x][1]===filter);
 const active=position===null?null:current[position];
 useEffect(()=>{const d=dialog.current;if(active&&d&&!d.open)d.showModal();},[active]);
 function move(n){setPosition(p=>(p+n+current.length)%current.length)}
 function close(){setPosition(null);opener.current?.focus()}
 return <>
  <div className="filterbar" aria-label="Fotogalerie filtern">{filters.map(f=><button type="button" className={'filter '+(f===filter?'on':'')} aria-pressed={f===filter} onClick={()=>setFilter(f)} key={f}>{f}</button>)}</div>
  <div className="gallery-grid">{current.map((x,i)=><button type="button" className="gallery-card" onClick={e=>{opener.current=e.currentTarget;setPosition(i)}} key={x} aria-label={images[x][0]+' vergrößern'}><div className="gallery-media"><Picture id={x} sizes="(max-width:570px) 90vw, (max-width:900px) 45vw, 360px"/></div><span>{images[x][0]} <b aria-hidden="true">↗</b></span></button>)}</div>
  <dialog ref={dialog} className="lightbox" aria-label="Fotoansicht" onClose={close} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>
   {active&&<div className="lightbox-inner"><button type="button" className="icon-btn close" onClick={()=>dialog.current?.close()} aria-label="Fotoansicht schließen">×</button><div className="lightbox-image"><Picture id={active} sizes="95vw" loading="eager"/></div><div className="lightbox-controls"><button type="button" className="icon-btn" onClick={()=>move(-1)} aria-label="Vorheriges Foto">←</button><p aria-live="polite">{images[active][0]} <small>{position+1} / {current.length}</small></p><button type="button" className="icon-btn" onClick={()=>move(1)} aria-label="Nächstes Foto">→</button></div></div>}
  </dialog>
 </>
}
