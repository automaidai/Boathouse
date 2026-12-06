import assert from 'node:assert/strict';
const base=process.argv[2]||'http://localhost:3038';
const routes=['/','/unterkunft','/ausstattung','/fotos-videos','/umgebung-aktivitaeten','/wassererlebnisse','/preise-verfuegbarkeit','/online-buchen','/kontakt-anreise','/faq','/gaestebewertungen','/impressum','/datenschutz','/agb','/mehr'];
const pageTitles=new Set();
for(const path of routes){
 const response=await fetch(new URL(path,base));
 assert.equal(response.status,200,path);
 const html=await response.text();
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
console.log('Geprüft:', routes.length,'Seiten, Metadaten, Bilder, Manifest, robots.txt, Sitemap und 404');
