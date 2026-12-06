import {site,pages} from '../lib/site';
export default function sitemap(){return ['',...Object.keys(pages).filter(s=>!['impressum','datenschutz','agb','mehr','gaestebewertungen'].includes(s))].map(s=>({url:new URL('/'+s,site.origin).href}))}
