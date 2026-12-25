'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
export const paths={
 home:'M3 11 12 3l9 8v9h-6v-6H9v6H3z',
 house:'M4 20V8l8-5 8 5v12z M9 20v-6h6v6',
 image:'M3 4h18v16H3z M4 17l5-5 4 4 3-3 4 4 M15 8h.1',
 map:'M12 22s6-5.7 6-12a6 6 0 0 0-12 0c0 6.3 6 12 6 12z M12 10h.1',
 more:'M5 6h14M5 12h14M5 18h14',
 book:'M4 7h16v13H4z M4 10h16 M8 4v5 M16 4v5 M9 14h6',
};
export function Icon({name}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>}
const tabs=[['/','Start','home'],['/unterkunft','Haus','house'],['/fotos-videos','Fotos','image'],['/online-buchen','Kalender','book'],['/mehr','Mehr','more']];
const groups={'/ausstattung':'/unterkunft','/preise-verfuegbarkeit':'/online-buchen','/umgebung-aktivitaeten':'/mehr','/wassererlebnisse':'/mehr','/kontakt-anreise':'/mehr','/faq':'/mehr','/gaestebewertungen':'/mehr','/datenschutz':'/mehr','/impressum':'/mehr','/agb':'/mehr'};
export default function Dock(){const path=usePathname();const group=groups[path]||path;return <nav className="dock" aria-label="App-Navigation">{tabs.map(([href,label,icon])=><Link className={group===href?'selected':undefined} aria-current={path===href?'page':undefined} href={href} key={href}><span><Icon name={icon}/></span>{label}</Link>)}</nav>}

