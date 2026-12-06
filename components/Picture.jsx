import Image from 'next/image';
import {images} from '../lib/site';
export default function Picture({id,priority=false,sizes='(max-width: 760px) 100vw, 55vw',alt,...props}){return <Image src={'/images/'+id+'.webp'} alt={alt??images[id]?.[0]??''} fill preload={priority} sizes={sizes} {...props}/>}
