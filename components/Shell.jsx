import Link from 'next/link';
import Image from 'next/image';
import Dock from './Dock';
import NavLinks from './NavLinks';
import {isPagePublished,site} from '../lib/site';

export function Header(){return <header className="top"><div className="top-inner">
  <Link href="/" className="brand" aria-label="Boathouse Neu Venedig, Startseite"><Image src="/images/logo-weiss.png" alt="" width={1681} height={371} sizes="(max-width:360px) 113px, (max-width:760px) 128px, 170px" loading="eager"/></Link>
  <NavLinks/>
  <Link href="/online-buchen" className="top-cta">Aufenthalt anfragen <span aria-hidden="true">→</span></Link>
</div></header>}
export function Footer(){return <footer className="footer"><div className="wrap footer-grid">
  <div><Image className="footer-logo" src="/images/logo-weiss.png" width={1681} height={371} sizes="162px" alt="Boathouse Neu Venedig"/><p>{site.address}</p><a href={'mailto:'+site.email}>{site.email}</a></div>
  <div><h2>Entdecken</h2><Link href="/unterkunft">Unterkunft</Link><Link href="/ausstattung">Ausstattung</Link><Link href="/wassererlebnisse">Wassererlebnisse</Link><Link href="/fotos-videos">Fotogalerie</Link></div>
  <div><h2>Planen</h2><Link href="/online-buchen">Verfügbarkeit &amp; Anfrage</Link>{isPagePublished('preise-verfuegbarkeit')&&<Link href="/preise-verfuegbarkeit">Preise &amp; Verfügbarkeit</Link>}<Link href="/kontakt-anreise">Kontakt &amp; Anreise</Link><Link href="/faq">FAQ</Link></div>
  <div><h2>Rechtliches</h2><Link className="legal-link" href="/impressum">Impressum</Link><Link className="legal-link" href="/datenschutz">Datenschutz</Link>{isPagePublished('agb')&&<Link className="legal-link" href="/agb">Buchungsbedingungen</Link>}</div>
</div><div className="wrap footer-end"><span>BOATHOUSE NEU VENEDIG · BERLIN</span><span className="icon-credit">Kanu-Icon von <a href="https://icons8.de/">Icons8</a></span></div></footer>}
export {Dock};

