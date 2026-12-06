import Link from 'next/link';
import Picture from '../components/Picture';
import {site} from '../lib/site';
const experiences=[
 ['/unterkunft','01','Das Haus','Naturholz, offene Wohnküche und drei Schlafzimmer.','schlafzimmer-dach'],
 ['/ausstattung','02','Drinnen & draußen','Terrasse mit Outdoorküche, Garten, Sauna und Whirlpool.','garten'],
 ['/wassererlebnisse','03','Raus aufs Wasser','Vom eigenen Steg in die Kanäle von Neu Venedig.','wasser-abend'],
];
export default function Home(){
 const lodging={'@context':'https://schema.org','@type':'LodgingBusiness',name:site.name,url:site.origin,description:site.description,image:new URL('/images/wohnkueche.webp',site.origin).href,email:site.email,telephone:site.phone,address:{'@type':'PostalAddress',streetAddress:site.streetAddress,postalCode:site.postalCode,addressLocality:site.locality,addressCountry:'DE'}};
 return <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(lodging).replace(/</g,'\\u003c')}}/>
 <div className="wrap">
  <section className="hero">
   <div className="hero-copy"><p className="eyebrow"><span className="dot"/> BERLIN · NEU VENEDIG</p><h1>Dein Rückzugsort <em>am Wasser.</em></h1><p className="lede">Ein ganzes Ferienhaus für euch. Mit offenem Wohnbereich, Garten am Kanal und dem Müggelsee gleich in der Nähe.</p><div className="actions"><Link className="btn primary" href="/online-buchen">Aufenthalt anfragen <span aria-hidden="true">→</span></Link><Link className="btn secondary" href="/unterkunft">Haus entdecken <span aria-hidden="true">↓</span></Link></div><p className="registration-note">Registrierungsnummer der Unterkunft: <strong>{site.registrationNumber}</strong></p></div>
   <div className="hero-media"><Picture id="wohnkueche" priority sizes="(max-width:760px) 92vw, (max-width:1200px) 56vw, 670px"/><div className="image-chip"><span className="dot"/> Echte Einblicke ins Boathouse</div></div>
  </section>
  <dl className="facts">{[['104 m²','Raum zum Ankommen'],['Bis zu 8','Schlafplätze'],['3','Schlafräume'],['Direkt','am Wasser']].map(([value,label])=><div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl>
  <section className="section" aria-labelledby="erleben"><p className="eyebrow">ANKOMMEN & ABSCHALTEN</p><div className="section-head"><h2 id="erleben">Eure Auszeit, <em>euer Tempo.</em></h2><Link className="text-link" href="/fotos-videos">Alle Fotos ansehen <span aria-hidden="true">→</span></Link></div>
   <div className="triptych">{experiences.map(([href,num,title,desc,pic])=><Link href={href} className="editorial-card" key={href}><div className="card-media"><Picture id={pic} sizes="(max-width:540px) 92vw, (max-width:760px) 45vw, 360px"/></div><div className="card-content"><p className="eyebrow">{num} / BOATHOUSE</p><h3>{title}</h3><p>{desc}</p><span className="round-arrow" aria-hidden="true">→</span></div></Link>)}</div>
  </section>
  <section className="feature section"><div className="feature-media"><Picture id="see-stimmung"/></div><div className="feature-copy"><p className="eyebrow">BERLINS GRÜNE SEITE</p><h2>Kanäle, Seen <em>und Großstadt.</em></h2><p>Durch Neu Venedig spazieren, eine Runde am Müggelsee drehen oder in Friedrichshagen Kaffee trinken. So ruhig kann Berlin sein.</p><Link className="btn secondary" href="/umgebung-aktivitaeten">Umgebung entdecken <span aria-hidden="true">→</span></Link></div></section>
  <section className="closing section"><p className="eyebrow">BOATHOUSE NEU VENEDIG</p><h2>Das Wasser <em>wartet.</em></h2><p>Schickt uns eure Reisedaten. Wir melden uns mit Verfügbarkeit und Preis.</p><Link className="btn ivory" href="/online-buchen">Wunschtermin anfragen <span aria-hidden="true">→</span></Link></section>
 </div></>
}
