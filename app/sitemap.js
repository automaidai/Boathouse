import {site,pages,noIndexPages} from '../lib/site';
export default function sitemap(){
 if(!site.index) return [];
 return ['',...Object.keys(pages).filter(slug=>!noIndexPages.has(slug))].map(slug=>({url:new URL('/'+slug,site.origin).href}));
}
