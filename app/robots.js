import {site} from '../lib/site';
export default function robots(){return {rules:{userAgent:'*',allow:'/'},...(site.index?{sitemap:site.origin+'/sitemap.xml'}:{})}}
