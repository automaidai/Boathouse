'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';

const nav = [
 ['/unterkunft','Das Haus',['/ausstattung']],
 ['/fotos-videos','Galerie',[]],
 ['/umgebung-aktivitaeten','Umgebung',['/wassererlebnisse']],
 ['/online-buchen','Verfügbarkeit',[]],
 ['/kontakt-anreise','Kontakt',[]],
];
export default function NavLinks() {
 const path = usePathname();
 return <nav className="desktop-nav" aria-label="Hauptnavigation">
  {nav.map(([href,label,related])=><Link key={href} href={href}
   aria-current={path===href?'page':undefined} data-section-current={related.includes(path)?'true':undefined}>{label}</Link>)}
 </nav>;
}

