import AccessGate from '../../components/AccessGate';
import {safeReturnPath} from '../../lib/access.mjs';

export const metadata = {title:'Willkommen | Boathouse Neu Venedig', robots:{index:false, follow:false}};
export const dynamic = 'force-dynamic';
export default async function AccessPage({searchParams}) {
 const params = await searchParams;
 return <AccessGate returnTo={safeReturnPath(params?.next)}/>;
}
