import type { APIRoute } from 'astro';
export const GET:APIRoute=({url})=>new Response('User-agent: *\nDisallow: /admin\nSitemap: '+url.origin+'/sitemap.xml\nSitemap: '+url.origin+'/news-sitemap.xml\n',{headers:{'content-type':'text/plain'}});
