'use client';
import {useEffect, useRef, useState} from 'react';

export default function WaterfrontMotion(){
 const el=useRef(null);
 const [mode,setMode]=useState(null);
 const [playing,setPlaying]=useState(false);
 const [blocked,setBlocked]=useState(false);

 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=window.matchMedia('(max-width: 760px) and (orientation: portrait)');
  const reducedData=window.matchMedia('(prefers-reduced-data: reduce)');
  const connection=navigator.connection;
  function refresh(){
   setMode(motion.matches || reducedData.matches || connection?.saveData ? null : narrow.matches ? 'portrait' : 'wide');
  }
  refresh();
  for(const query of [motion,narrow,reducedData]) query.addEventListener('change',refresh);
  connection?.addEventListener?.('change',refresh);
  return ()=>{
   for(const query of [motion,narrow,reducedData]) query.removeEventListener('change',refresh);
   connection?.removeEventListener?.('change',refresh);
  };
 },[]);

 function toggle(){
  const video=el.current;
  if(!video) return;
  if(video.paused) video.play().catch(()=>setPlaying(false));
  else video.pause();
 }

 return <>
  <div className="waterfront-media" aria-hidden="true">
   <picture>
    <source media="(max-width: 760px) and (orientation: portrait)" srcSet="/video/seeabend-portrait.webp"/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/video/seeabend-wide.webp" alt="" width="960" height="540" fetchPriority="high"/>
   </picture>
   {mode&&!blocked&&<video key={mode} ref={el} src={'/video/seeabend-'+mode+'.mp4'} muted loop autoPlay playsInline preload="none" disablePictureInPicture
    onPlaying={event=>{event.currentTarget.classList.add('has-played');setPlaying(true);}} onPause={()=>setPlaying(false)} onError={()=>{setPlaying(false);setBlocked(true);}}/>}
  </div>
  {mode&&!blocked&&<button className="waterfront-toggle" type="button" onClick={toggle} aria-label={playing?'Hintergrundvideo anhalten':'Hintergrundvideo abspielen'}>
   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {playing?<path d="M9 5v14M15 5v14"/>:<path d="m8 5 12 7-12 7z"/>}
   </svg>
  </button>}
 </>;
}
