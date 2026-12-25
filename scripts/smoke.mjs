import assert from 'node:assert/strict';
const base=process.argv[2]||'http://localhost:3038';
const routes=['/','/unterkunft','/ausstattung','/fotos-videos','/umgebung-aktivitaeten','/wassererlebnisse','/online-buchen','/kontakt-anreise','/faq','/gaestebewertungen','/impressum','/datenschutz','/mehr'];
const hiddenRoutes=['/preise-verfuegbarkeit','/agb'];
const pageTitles=new Set();
const rendered=new Map();
for(const path of routes){
 const response=await fetch(new URL(path,base));
 assert.equal(response.status,200,path);
 const html=await response.text();
 rendered.set(path,html);
 for(const hidden of hiddenRoutes)assert(!html.includes('href="'+hidden+'"'),path+' links to '+hidden);
 assert.doesNotMatch(html,/Registrierungsnummer der Unterkunft/i,path);
 assert.equal([...html.matchAll(/<h1(?: |>)/g)].length,1,path+' h1');
 assert.match(html,/<link rel="canonical"/);
 assert.match(html,/<meta property="og:image"/);
 const title=/<title>(.*?)<\/title>/.exec(html)?.[1];
 assert(title&&!pageTitles.has(title),path+' unique title');pageTitles.add(title);
 const source=new Set([...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(x=>x.startsWith('/images/')));
 for(const file of source)assert.equal((await fetch(new URL(file,base),{method:'HEAD'})).status,200,file);
}
for(const path of ['/robots.txt','/sitemap.xml','/manifest.webmanifest','/images/logo-weiss.png','/images/social.jpg'])
 assert.equal((await fetch(new URL(path,base))).status,200,path);
for(const path of ['/dieser-pfad-existiert-nicht',...hiddenRoutes])
 assert.equal((await fetch(new URL(path,base))).status,404,path);
const sitemap=await (await fetch(new URL('/sitemap.xml',base))).text();
for(const path of hiddenRoutes)assert(!sitemap.includes(path+'</loc>'),path+' in sitemap');
const imprint=rendered.get('/impressum').split('</main>')[0];
for(const item of ['New Venice GbR','Im Haselwinkel 3','Rotkehlchenweg 472','einzelvertretungsberechtigt'])
 assert(imprint.includes(item),item);
const privacy=rendered.get('/datenschutz').split('</main>')[0];
for(const item of ['Hosting und technische Zugriffe','Vercel','Buchungsanfrage','Eure Rechte'])
 assert(privacy.includes(item),item);
const booking=rendered.get('/online-buchen').match(/<form.*?<\/form>/)?.[0];
assert(booking,'Booking form rendered');
assert.match(booking,/<fieldset disabled/,'disabled without JS');
assert.doesNotMatch(booking,/<(?:input|textarea|select)[^>]*\sname=/,'personal data never serialized by native form');
for(const field of ['firstName','lastName','phone','email']){
 const input=booking.match(new RegExp('<input[^>]*id="booking-'+field+'"[^>]*>'))?.[0];
 assert(input&&/\brequired\b/.test(input),field+' is required');
}
assert.match(booking,/Aufenthalt anfragen/,'direct booking request');
assert.match(rendered.get('/online-buchen'),/availability-title/,'availability calendar rendered');
assert.doesNotMatch(rendered.get('/online-buchen'),/script\.google\.com\/macros/,'private source URL stays on server');
assert.match(rendered.get('/online-buchen'),/<noscript>.*mailto:/,'email fallback without JS');
console.log('Geprüft:', routes.length,'Seiten, Metadaten, Bilder, Rechtliches, Buchungs-Fallback, Manifest, robots.txt, Sitemap und 404');

