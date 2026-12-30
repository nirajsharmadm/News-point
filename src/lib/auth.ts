import { env } from 'cloudflare:workers';
import type { AstroCookies } from 'astro';
export type Role='editor'|'reporter';
const encoder=new TextEncoder();
const config=env as typeof env & {SESSION_SECRET?:string;EDITOR_PASSWORD?:string;REPORTER_PASSWORD?:string};
async function digest(value:string){return new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(value)))}
async function equal(a:string,b:string){const x=await digest(a),y=await digest(b);let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0}
async function sign(data:string){if(!config.SESSION_SECRET||config.SESSION_SECRET.length<32)throw new Error('Session secret missing');const key=await crypto.subtle.importKey('raw',encoder.encode(config.SESSION_SECRET),{name:'HMAC',hash:'SHA-256'},false,['sign']);return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',key,encoder.encode(data))),b=>b.toString(16).padStart(2,'0')).join('')}
export async function login(role:Role,password:string,cookies:AstroCookies,url:URL){const expected=role==='editor'?config.EDITOR_PASSWORD:config.REPORTER_PASSWORD;if(!expected||expected.length<12||!config.SESSION_SECRET||config.SESSION_SECRET.length<32||!(await equal(password,expected)))return false;const data=role+'.'+(Date.now()+8*60*60*1000);cookies.set('np24_session',data+'.'+await sign(data),{path:'/',httpOnly:true,sameSite:'strict',secure:url.protocol==='https:',maxAge:28800});return true}
export async function user(cookies:AstroCookies):Promise<Role|null>{try{let token=cookies.get('np24_session')?.value;if(!token)return null;const [role,exp,sig]=token.split('.');if(!['editor','reporter'].includes(role)||!sig||!Number.isFinite(+exp)||+exp<Date.now()||!(await equal(sig,await sign(role+'.'+exp))))return null;return role as Role}catch{return null}}
export function sameOrigin(req:Request){return req.headers.get('origin')===new URL(req.url).origin}
