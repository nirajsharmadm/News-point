import { env } from 'cloudflare:workers';
export const categories = [
 ['kushinagar','कुशीनगर'],['uttar-pradesh','उत्तर प्रदेश'],['national','देश'],['politics','राजनीति'],['public-issues','जनसमस्याएं'],['special','विशेष रिपोर्ट'],['video','वीडियो']
] as const;
export const categoryName = (slug:string) => categories.find(x=>x[0]===slug)?.[1] ?? 'समाचार';
export interface Story { id:string;title:string;slug:string;summary:string;body:string;category:string;author:string;image_key:string|null;image_credit:string|null;youtube_id:string|null;status:'draft'|'review'|'published';featured:number;breaking:number;created_at:string;updated_at:string;published_at:string|null }
export const db = () => env.DB;
export async function published(category?:string, search?:string):Promise<Story[]> {
 let q='SELECT * FROM stories WHERE status = ?'; const args:string[]=['published'];
 if(category){q+=' AND category = ?';args.push(category)}
 if(search){q+=' AND (title LIKE ? OR summary LIKE ?)';args.push('%'+search+'%','%'+search+'%')}
 q+=' ORDER BY published_at DESC LIMIT 80';
 return (await db().prepare(q).bind(...args).all<Story>()).results;
}
export const formatDate=(v:string|null)=>v?new Intl.DateTimeFormat('hi-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date(v)):'';
export const imagePath=(s:Story)=>s.image_key?'/media/'+encodeURIComponent(s.image_key):null;
export function videoId(v:string){ if(!v)return null; try {const u=new URL(v); let id=u.hostname==='youtu.be'?u.pathname.slice(1):['www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname)?(u.searchParams.get('v')??u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]):null;return id&&/^[\w-]{11}$/.test(id)?id:null;}catch{return null}}
