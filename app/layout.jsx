import './globals.css';
import {Header, Footer, Dock} from '../components/Shell';
import {metadataFor, site} from '../lib/site';
export const metadata={
 ...metadataFor('Boathouse Neu Venedig | Ferienhaus am Wasser in Berlin',site.description),
 metadataBase:new URL(site.origin), applicationName:site.name,
 icons:{icon:[{url:'/images/icon-192.png',sizes:'192x192',type:'image/png'}],apple:[{url:'/images/icon-180.png',sizes:'180x180',type:'image/png'}]},
};
export const viewport={width:'device-width',initialScale:1,themeColor:'#f6f2e9',viewportFit:'cover'};
export default function Layout({children}){return <html lang="de"><body><a className="skip" href="#inhalt">Zum Inhalt</a><Header/><main id="inhalt" tabIndex={-1}>{children}</main><Footer/><Dock/></body></html>}
