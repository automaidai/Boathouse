import Link from 'next/link';
import {notFound} from 'next/navigation';
import Picture from '../../components/Picture';
import Gallery from '../../components/Gallery';
import Booking from '../../components/Booking';
import {faq,images,metadataFor,pages,site} from '../../lib/site';

export const dynamicParams=false;
export function generateStaticParams(){return Object.keys(pages).map(slug=>({slug}))}
export async function generateMetadata({params}){
 const {slug}=await params;const p=Object.hasOwn(pages,slug)?pages[slug]:null;if(!p)return {};
 const meta=metadataFor(p.title+' | '+site.name,p.intro,'/'+slug);
 if(['mehr','impressum','datenschutz','agb','gaestebewertungen'].includes(slug))meta.robots={index:false,follow:true};
 return meta
}
const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(site.address);
const credits=[
 ['Neu Venedig','Fridolin freudenfett','https://commons.wikimedia.org/wiki/File:Neu-Venedig-001.JPG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0/'],
 ['Müggelsee','Brücke-Osteuropa','https://commons.wikimedia.org/wiki/File:M%C3%BCggelsee_Berlin.jpg','CC0 1.0','https://creativecommons.org/publicdomain/zero/1.0/'],
];
function Credits(){return <aside className="credits"><h2>Bildnachweise</h2><ul>{credits.map(([title,author,url,license,licenseUrl])=><li key={title}><a href={url}>{title}</a> · {author} · <a href={licenseUrl}>{license}</a> · für die Website skaliert und als WebP bereitgestellt.</li>)}<li>Die beiden Stimmungsbilder am Wasser stammen aus Adobe Stock. Sie zeigen nicht das Grundstück.</li></ul></aside>}
function Contact(){return <div className="detail-grid"><article className="pane"><p className="eyebrow">AM WASSER IN RAHNSDORF</p><h2>Anfahrt</h2><address>{site.name}<br/>{site.address}</address><a className="btn secondary" href={maps} target="_blank" rel="noreferrer">Route in Google Maps →</a></article><article className="pane"><p className="eyebrow">MELDET EUCH</p><h2>Kontakt</h2><p><a href={'mailto:'+site.email}>{site.email}</a><br/><a href={'tel:'+site.phone.replaceAll(' ','')}>{site.phone}</a></p><a className="btn secondary" href={site.wa} target="_blank" rel="noreferrer">WhatsApp öffnen →</a></article></div>}
export default async function Page({params}){
 const {slug}=await params;const p=Object.hasOwn(pages,slug)?pages[slug]:null;if(!p)notFound();
 return <div className="wrap subpage">
  <nav className="crumb" aria-label="Brotkrumennavigation"><Link href="/">Start</Link><span aria-hidden="true">/</span><span aria-current="page">{p.title}</span></nav>
  <section className={'subhero '+(p.image?'with-photo':'')}><div><p className="eyebrow">{p.label}</p><h1>{p.heading}</h1><p className="lede">{p.intro}</p></div>{p.image&&<div className="subhero-media"><Picture id={p.image} priority/></div>}</section>
  {p.groups&&<div className="detail-grid">{p.groups.map(([title,items])=><article className="pane" key={title}><h2>{title}</h2><ul className="bullet-list">{items.map(s=><li key={s}>{s}</li>)}</ul></article>)}</div>}
  {p.photos&&<div className="triptych gallery-preview">{p.photos.map(id=><figure key={id}><div className="card-media"><Picture id={id} sizes="(max-width:540px) 90vw, (max-width:760px) 45vw, 360px"/></div><figcaption>{images[id][0]}</figcaption></figure>)}</div>}
  {slug==='fotos-videos'&&<><Gallery/><Credits/></>}
  {slug==='umgebung-aktivitaeten'&&<Credits/>}
  {slug==='online-buchen'&&<><p className="registration-note">Registrierungsnummer der Unterkunft: <strong>{site.registrationNumber}</strong></p><Booking/></>}
  {slug==='preise-verfuegbarkeit'&&<p className="registration-note">Registrierungsnummer der Unterkunft: <strong>{site.registrationNumber}</strong></p>}
  {slug==='kontakt-anreise'&&<Contact/>}
  {slug==='faq'&&<div className="faqs">{faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>}
  {slug==='gaestebewertungen'&&<Link className="btn secondary" href="/kontakt-anreise">Kontakt aufnehmen →</Link>}
  {slug==='impressum'&&<div className="pane legal"><h2>Kontakt zum Boathouse</h2><address>{site.name}<br/>{site.address}</address><p><a href={'mailto:'+site.email}>{site.email}</a><br/><a href={'tel:'+site.phone.replaceAll(' ','')}>{site.phone}</a></p></div>}
  {slug==='datenschutz'&&<div className="pane legal"><h2>Buchungsanfrage und externe Dienste</h2><p>Das Formular erstellt im Browser den Text für eine E-Mail. Die Website übermittelt die Formularangaben nicht automatisch. Wenn ihr eine E-Mail selbst absendet, gelten die Bedingungen eures Mail-Anbieters. Google Maps und WhatsApp öffnen sich nur, wenn ihr die entsprechenden Links anklickt.</p><p>Diese Website bindet keine Karten oder Social-Media-Widgets ein, verwendet kein Analyse-Tracking und speichert keine Formulardaten im Browser-Speicher.</p><Link className="text-link" href="/kontakt-anreise">Datenschutzfrage stellen →</Link></div>}
  {slug==='agb'&&<Link className="btn secondary" href="/kontakt-anreise">Buchungsbedingungen anfragen →</Link>}
  {slug==='mehr'&&<div className="more-list">{Object.entries(pages).filter(([id])=>id!=='mehr').map(([id,z])=><Link className="pane" key={id} href={'/'+id}><strong>{z.title}</strong><span aria-hidden="true">→</span></Link>)}</div>}
  {p.next&&<div className="next-action"><Link className="btn primary" href={p.next[0]}>{p.next[1]} →</Link><Link className="text-link" href="/mehr">Alle Seiten</Link></div>}
 </div>
}
