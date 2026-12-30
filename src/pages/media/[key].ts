import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import {db} from '../../lib/news';
export const GET:APIRoute=async({params})=>{const key=params.key??'';if(!/^[a-f0-9-]+\.(jpg|png|webp)$/.test(key))return new Response(null,{status:404});const s=await db().prepare("SELECT id FROM stories WHERE image_key=? AND status='published' LIMIT 1").bind(key).first();if(!s)return new Response(null,{status:404});const obj=await env.MEDIA.get(key);if(!obj)return new Response(null,{status:404});const headers=new Headers({'cache-control':'public, max-age=300','x-content-type-options':'nosniff'});obj.writeHttpMetadata(headers);return new Response(obj.body,{headers})};
