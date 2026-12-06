import assert from 'node:assert/strict';
const base=process.argv[2]||'http://localhost:3038';
const routes=['/','/unterkunft','/ausstattung','/fotos-videos','/umgebung-aktivitaeten','/wassererlebnisse','/preise-verfuegbarkeit','/online-buchen','/kontakt-anreise','/faq','/gaestebewertungen','/impressum','/datenschutz','/agb','/mehr'];
const pageTitles=new Set();
const rendered=new Map();
for(const path of routes){
 const response=await fetch(new URL(path,base));
 assert.equal(response.status,200,path);
 const html=await response.text();
 rendered.set(path,html);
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
assert.equal((await fetch(new URL('/dieser-pfad-existiert-nicht',base))).status,404);
for(const path of ['/','/online-buchen','/preise-verfuegbarkeit']) {
 const main=rendered.get(path).split('</main>')[0];
 assert.match(main,/Registrierungsnummer der Unterkunft:/,path);
 assert.match(main,/11004860-10/,path);
}
const imprint=rendered.get('/impressum').split('</main>')[0];
for(const item of ['New Venice GbR','Im Haselwinkel 3','Rotkehlchenweg 472','einzelvertretungsberechtigt'])
 assert(imprint.includes(item),item);
const privacy=rendered.get('/datenschutz').split('</main>')[0];
for(const item of ['Verantwortliche Stelle','Vercel','Buchungsanfrage','Eure Rechte'])
 assert(privacy.includes(item),item);
const booking=rendered.get('/online-buchen').match(/<form.*?<\/form>/)?.[0];
assert(booking,'Booking form rendered');
assert.match(booking,/<fieldset disabled/,'disabled without JS');
assert.doesNotMatch(booking,/<(?:input|textarea|select)[^>]*\sname=/,'personal data never serialized by native form');
assert.match(rendered.get('/online-buchen'),/<noscript>.*mailto:/,'email fallback without JS');
console.log('Geprüft:', routes.length,'Seiten, Metadaten, Bilder, Rechtliches, Buchungs-Fallback, Manifest, robots.txt, Sitemap und 404');
