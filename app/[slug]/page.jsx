import Link from 'next/link';
import {notFound} from 'next/navigation';
import Picture from '../../components/Picture';
import Gallery from '../../components/Gallery';
import Booking from '../../components/Booking';
import {Imprint, Privacy} from '../../components/Legal';
import {faq,images,isPagePublished,metadataFor,noIndexPages,pages,site} from '../../lib/site';

export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(pages).filter(isPagePublished).map(slug=>({slug}))}
export async function generateMetadata({params}){
 const {slug}=await params;const p=isPagePublished(slug)?pages[slug]:null;if(!p)return {};
 const meta=metadataFor(p.title+' | '+site.name,p.intro,'/'+slug);
 if(noIndexPages.has(slug))meta.robots={index:false,follow:true};
 return meta
}
const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(site.address);
const credits=[
 ['Neu Venedig','Fridolin freudenfett','https://commons.wikimedia.org/wiki/File:Neu-Venedig-001.JPG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 ['Müggelsee','Brücke-Osteuropa','https://commons.wikimedia.org/wiki/File:M%C3%BCggelsee_Berlin.jpg','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
];
function Credits(){return <aside className="credits" id="bildnachweise"><h2>Bildnachweise</h2><ul>{credits.map(([title,author,url,license,licenseUrl])=><li key={title}><a href={url}>{title}</a> · {author} · <a href={licenseUrl}>{license}</a> · für die Website skaliert und als WebP bereitgestellt.</li>)}<li>Die beiden Stimmungsbilder am Wasser stammen aus Adobe Stock. Sie zeigen nicht das Grundstück.</li></ul></aside>}
function Contact(){return <>
 <header className="contact-heading">
  <h1>Kontakt &amp; Anreise</h1>
  <p>Fragen zum Boathouse oder zur Anreise? So erreicht ihr uns.</p>
 </header>
 <div className="contact-grid">
  <section className="pane contact-card" aria-labelledby="contact-title">
   <h2 id="contact-title">Kontakt</h2>
   <div className="contact-details">
    <a className="contact-direct" href={'mailto:'+site.email}><span>E-Mail</span><strong>{site.email}</strong></a>
    <a className="contact-direct" href={site.phoneHref}><span>Telefon</span><strong>{site.phone}</strong></a>
   </div>
   <a className="btn secondary" href={site.wa} target="_blank" rel="noreferrer">WhatsApp öffnen <span aria-hidden="true">↗</span></a>
  </section>
  <section className="pane contact-card" aria-labelledby="arrival-title">
   <h2 id="arrival-title">Anreise</h2>
   <address><strong>{site.name}</strong><br/>{site.streetAddress}<br/>{site.postalCode} {site.locality}</address>
   <iframe className="contact-map" title="Google Maps: Boathouse Neu Venedig am Rotkehlchenweg 472 in Berlin" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2426.4090311676996!2d13.7062394!3d52.4294306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a8375cfef9bf75%3A0x57b2d10ee2d530be!2sRotkehlchenweg%20472%2C%2012589%20Berlin-Bezirk%20Treptow-K%C3%B6penick!5e1!3m2!1sde!2sde!4v1798197990146!5m2!1sde!2sde" width="600" height="200" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
   <div className="contact-route-actions">
    <a className="btn secondary" href={maps} target="_blank" rel="noreferrer">Google Maps <span aria-hidden="true">↗</span></a>
    <a className="text-link" href="https://www.bvg.de/de/verbindungen/verbindungssuche" target="_blank" rel="noreferrer">Bus &amp; Bahn <span aria-hidden="true">↗</span></a>
   </div>
  </section>
 </div>
 <section className="contact-request" aria-labelledby="contact-request-title">
  <div><h2 id="contact-request-title">Aufenthalt planen</h2><p>Verfügbarkeit prüfen und unverbindlich anfragen.</p></div>
  <Link className="btn primary" href="/online-buchen">Zum Kalender <span aria-hidden="true">→</span></Link>
 </section>
 </>}
const localIdeas = [
 ['Kanäle und Alt-Rahnsdorf','Startet mit einem Spaziergang an den Kanälen. Wer den Ort weiter erkunden möchte, findet in Alt-Rahnsdorf den historischen Dorfanger und die Dorfkirche.','Rahnsdorf entdecken','https://www.berlin.de/special/stadtteile/koepenick/917333-5170819-rahnsdorf.html'],
 ['Müggelsee und Mühlenfließ','Von der Waldschänke in Rahnsdorf könnt ihr am Fredersdorfer Mühlenfließ bis zur Mündung am Müggelsee spazieren.','Zum Schutzgebiet','https://www.berlin.de/sen/uvk/natur-und-gruen/naturschutz/schutzgebiete/naturschutzgebiete/mueggelsee-und-fredersdorfer-muehlenfliess/'],
 ['Kaffee in Friedrichshagen','Auf der Bölschestraße findet ihr Cafés und kleine Läden. Die Straße führt bis hinunter zum Müggelsee.','Zur Bölschestraße','https://www.berlin.de/special/shopping/einkaufsmeilen/6339622-1724955-boelschestrasse.html'],
];
function LocalIdeas(){return <section className="local-ideas" aria-labelledby="ausflugstipps">
 <p className="eyebrow">RUND UM NEU VENEDIG</p><h2 id="ausflugstipps">Drei Ideen für euren Ausflug.</h2>
 <div className="detail-grid">{localIdeas.map(([title,text,label,url])=><article className="pane" key={title}>
  <h3>{title}</h3><p>{text}</p><a className="text-link" href={url} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>
 </article>)}</div>
 </section>}
const hubGroups = [
 ['Entdecken', [
  ['unterkunft','Räume und Schlafplätze'], ['ausstattung','Küche, Garten und Wellness'],
  ['fotos-videos','Echte Aufnahmen vom Haus und Garten'], ['umgebung-aktivitaeten','Neu Venedig, Müggelsee und Ausflüge'],
  ['wassererlebnisse','Steg, Boot, Kanu und SUP']]],
 ['Aufenthalt planen', [
  ['preise-verfuegbarkeit','So bekommt ihr ein Angebot'], ['online-buchen','Unverbindliche Anfrage stellen'],
  ['kontakt-anreise','Adresse, Weg und Kontakt'], ['faq','Antworten auf häufige Fragen']]],
 ['Rechtliches', [['impressum','Wer hinter der Website steht'],['datenschutz','Umgang mit personenbezogenen Daten'],['agb','Informationen vor einer Buchung']]],
];
function Hub(){return <div className="hub">{hubGroups.map(([heading,entries],index)=><section key={heading} aria-labelledby={'hub-'+index}>
 <h2 id={'hub-'+index}>{heading}</h2><div className="more-list">{entries.filter(([id])=>isPagePublished(id)).map(([id,note])=><Link className="pane" key={id} href={'/'+id}><span><strong>{pages[id].title}</strong><small>{note}</small></span><span aria-hidden="true">→</span></Link>)}</div>
 </section>)}</div>}
export default async function Page({params}){
 const {slug}=await params;const p=isPagePublished(slug)?pages[slug]:null;if(!p)notFound();
 return <div className={'wrap subpage'+(slug==='kontakt-anreise'?' contact-page':'')}>
  <nav className="crumb" aria-label="Brotkrumennavigation"><Link href="/">Start</Link><span aria-hidden="true">/</span><span aria-current="page">{p.title}</span></nav>
  {!['online-buchen','kontakt-anreise'].includes(slug)&&<><section className={'subhero '+(p.image?'with-photo':'')}><div><p className="eyebrow">{p.label}</p><h1>{p.heading}</h1><p className="lede">{p.intro}</p></div>{p.image&&<div className="subhero-media"><Picture id={p.image} priority sizes="(max-width:760px) 92vw, (max-width:1250px) 46vw, 615px"/></div>}</section></>}
  {slug==='unterkunft'&&<div className="accommodation-location-map"><Picture id="boathouse-lagekarte-freizeit" sizes="(max-width:760px) 92vw, (max-width:1392px) 90vw, 1280px"/></div>}
  {slug==='umgebung-aktivitaeten'&&<LocalIdeas/>}
  {p.groups&&<div className="detail-grid">{p.groups.map(([title,items])=><article className="pane" key={title}><h2>{title}</h2><ul className="bullet-list">{items.map(s=><li key={s}>{s}</li>)}</ul></article>)}</div>}
  {p.photos&&<div className={p.photos.length===1?"gallery-preview gallery-single":'triptych gallery-preview'+(p.photos.length===4?' gallery-pair':'')}>{p.photos.map(id=><figure key={id}><div className={'card-media'+(id==='boathouse-lagekarte-freizeit'?' location-map-media':'')}><Picture id={id} sizes={p.photos.length===1?"(max-width:760px) 92vw, 640px":p.photos.length===4?"(max-width:540px) 90vw, (max-width:760px) 45vw, 630px":"(max-width:540px) 90vw, (max-width:760px) 45vw, 360px"}/></div><figcaption>{images[id][0]}</figcaption></figure>)}</div>}
  {slug==='fotos-videos'&&<><Gallery/><Credits/></>}
  {slug==='umgebung-aktivitaeten'&&<Credits/>}
  {['unterkunft','ausstattung'].includes(slug)&&<Link className="text-link" href="/fotos-videos">Alle Hausfotos in der Galerie <span aria-hidden="true">→</span></Link>}
  {slug==='online-buchen'&&<Booking/>}
  {slug==='kontakt-anreise'&&<Contact/>}
  {slug==='faq'&&<div className="faqs">{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>}
  {slug==='gaestebewertungen'&&<Link className="btn secondary" href="/kontakt-anreise">Kontakt aufnehmen →</Link>}
  {slug==='impressum'&&<Imprint/>}
  {slug==='datenschutz'&&<Privacy/>}
  {slug==='agb'&&<div className="pane legal"><h2>Vor einer Buchung</h2><p>Preis, Verfügbarkeit, kostenpflichtige Extras und die für euren Termin geltenden Buchungsbedingungen erhaltet ihr mit unserer Rückmeldung. Die Website nimmt keine Zahlungen oder verbindlichen Buchungen entgegen.</p><Link className="btn secondary" href="/kontakt-anreise">Buchungsbedingungen anfragen <span aria-hidden="true">→</span></Link></div>}
  {slug==='mehr'&&<Hub/>}
  {slug==='faq'&&<div className="next-action"><Link className="btn primary" href="/online-buchen">Aufenthalt anfragen <span aria-hidden="true">→</span></Link><Link className="text-link" href="/kontakt-anreise">Noch eine Frage?</Link></div>}
  {p.next&&<div className="next-action"><Link className="btn primary" href={p.next[0]}>{p.next[1]} →</Link><Link className="text-link" href="/mehr">Alle Seiten</Link></div>}
 </div>
}

