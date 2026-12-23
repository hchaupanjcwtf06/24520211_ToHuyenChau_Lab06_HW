import type {RequestHandler} from 'express';
export const csp="default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'";
export function boundaryHeaders(origins:string[]):RequestHandler{
 const allowed=new Set(origins.map(origin=>{const url=new URL(origin);if(!['http:','https:'].includes(url.protocol)||url.origin!==origin)throw Error('CORS requires exact HTTP(S) origins');return origin;}));
 return(request,response,next)=>{
  response.set({'Content-Security-Policy':csp,'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cache-Control':'no-store'});
  if(request.secure)response.set('Strict-Transport-Security','max-age=63072000; includeSubDomains; preload');
  const origin=request.get('Origin');response.vary('Origin');
  if(origin){if(!allowed.has(origin)){response.status(403).json({error:'Origin not allowed',code:'ORIGIN_DENIED'});return;}response.set('Access-Control-Allow-Origin',origin);}
  if(request.method==='OPTIONS'){
   const method=request.get('Access-Control-Request-Method');const headers=request.get('Access-Control-Request-Headers')?.toLowerCase().split(',').map(value=>value.trim())??[];
   if(!origin||!method||!['GET','POST'].includes(method)||headers.some(value=>value!=='content-type')){response.status(403).json({error:'Preflight not allowed',code:'PREFLIGHT_DENIED'});return;}
   response.set({'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'}).status(204).end();return;
  }
  next();
 };
}
