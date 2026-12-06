import Link from 'next/link';
import Image from 'next/image';
import Dock from './Dock';
import {site} from '../lib/site';

export function Header(){return <header className="top"><div className="top-inner">
  <Link href="/" className="brand" aria-label="Boathouse Neu Venedig, Startseite"><Image src="/images/logo-weiss.png" alt="" width={1681} height={371} preload/></Link>
  <nav className="desktop-nav" aria-label="Hauptnavigation"><Link href="/unterkunft">Das Haus</Link><Link href="/fotos-videos">Galerie</Link><Link href="/umgebung-aktivitaeten">Umgebung</Link><Link href="/kontakt-anreise">Kontakt</Link></nav>
  <Link href="/online-buchen" className="top-cta">Aufenthalt anfragen <span aria-hidden="true">→</span></Link>
</div></header>}
export function Footer(){return <footer className="footer"><div className="wrap footer-grid">
  <div><Image className="footer-logo" src="/images/logo-greige.jpeg" width={2736} height={791} alt="Boathouse Neu Venedig"/><p>{site.address}</p><p className="registration-note">Registrierungsnummer der Unterkunft: <strong>{site.registrationNumber}</strong></p><a href={'mailto:'+site.email}>{site.email}</a></div>
  <div><h2>Entdecken</h2><Link href="/unterkunft">Unterkunft</Link><Link href="/ausstattung">Ausstattung</Link><Link href="/wassererlebnisse">Wassererlebnisse</Link><Link href="/fotos-videos">Fotos &amp; Videos</Link></div>
  <div><h2>Planen</h2><Link href="/online-buchen">Buchungsanfrage</Link><Link href="/preise-verfuegbarkeit">Preise &amp; Verfügbarkeit</Link><Link href="/kontakt-anreise">Kontakt &amp; Anreise</Link><Link href="/faq">FAQ</Link><Link href="/gaestebewertungen">Gästebewertungen</Link></div>
  <div><h2>Rechtliches</h2><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link><Link href="/agb">AGB</Link></div>
</div><div className="wrap footer-end">BOATHOUSE NEU VENEDIG · BERLIN</div></footer>}
export {Dock};
