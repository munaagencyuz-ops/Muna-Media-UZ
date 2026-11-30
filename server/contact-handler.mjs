// Dual-channel submission receipts only. Never persist or log lead payloads.
const MAX_BODY=16384;
export const FIELDS=['name','company','phone','email','task','page'];
export const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const BLOCKED_EMAIL_DOMAINS=new Set([
 'example.com','example.org','example.net','test.com','test.ru','test.uz',
 'mailinator.com','guerrillamail.com','yopmail.com','tempmail.com','temp-mail.org',
 '10minutemail.com','trashmail.com','sharklasers.com','dispostable.com'
]);
const DUMMY_PHONES=new Set([
 '5556660606','15556660606','5555555555','1234567890','0123456789','9876543210'
]);
const SCANNER_PATTERN=/(?:javascript:|onerror\s*=|onload\s*=|\bunion\s+select\b|\bsleep\s*\(|\bbenchmark\s*\(|\bwaitfor\s+delay\b|acunetix|wvs_|netsparker|burpcollaborator|interact\.sh)/i;

export function isScannerOrJunkLead(lead){
 const emailLower=lead.email.toLowerCase();
 const atIdx=emailLower.lastIndexOf('@');
 const local=atIdx>0?emailLower.slice(0,atIdx):'';
 const domain=atIdx>0?emailLower.slice(atIdx+1):'';
 if(BLOCKED_EMAIL_DOMAINS.has(domain)||local==='testing'||local==='acunetix')return true;
 const digits=lead.phone.replace(/\D/g,'');
 if(DUMMY_PHONES.has(digits)||/^1?555\d{7}$/.test(digits)||/^(\d)\1{6,}$/.test(digits))return true;
 if(/^testing$/i.test(lead.company)&&(!/^\+?998/.test(digits)||/^testing@/i.test(emailLower)))return true;
 if(FIELDS.some(k=>k!=='page'&&SCANNER_PATTERN.test(lead[k])))return true;
 return false;
}

async function verifyTurnstile(env,token,clientIp){
 const hostnames=new Set((env.TURNSTILE_HOSTNAMES||'').split(',').map(h=>h.trim()).filter(Boolean));
 if(typeof token!=='string'||token.length===0||token.length>2048||hostnames.size===0)return false;
 try{
  const body=new URLSearchParams({secret:env.TURNSTILE_SECRET,response:token});
  if(clientIp)body.set('remoteip',clientIp);
  const r=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
   method:'POST',
   headers:{'Content-Type':'application/x-www-form-urlencoded'},
   signal:AbortSignal.timeout(10000),
   body
  });
  if(!r.ok)return false;
  const result=await r.json();
  return result?.success===true&&result.action==='contact'&&hostnames.has(result.hostname);
 }catch{return false;}
}

export const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
const failure=(status,error,code='INVALID_REQUEST')=>json({ok:false,stored:false,error,code},status);
export function leadCaptureAvailable(env={}){
 return env.LEAD_CAPTURE_ENABLED==='true'&&/^-[1-9][0-9]{0,15}$/.test(env.TELEGRAM_CHAT_ID||'')&&Number.isSafeInteger(Number(env.TELEGRAM_CHAT_ID))&&typeof env.TELEGRAM_BOT_TOKEN==='string'&&!!env.TELEGRAM_BOT_TOKEN&&typeof env.LEAD_HASH_KEY==='string'&&!!env.LEAD_HASH_KEY&&typeof env.LEAD_EMAIL?.send==='function'&&typeof env.LEAD_DELIVERY?.idFromName==='function'&&typeof env.LEAD_DELIVERY?.get==='function';
}
export async function onRequestPost({request,env}){
 if(new URL(request.url).origin!=='https://munamedia.uz'||request.headers.get('origin')!==new URL(request.url).origin)return failure(403,"So'rov manbasi tasdiqlanmadi.");
 if(!/^application\/json(?:\s*;.*)?$/i.test(request.headers.get('content-type')||''))return failure(415,'JSON formatida yuboring.');
 if(Number(request.headers.get('content-length')||0)>MAX_BODY)return failure(413,'Ariza hajmi juda katta.');
 let data;
 try{
  const reader=request.body?.getReader();if(!reader)return failure(400,"Ariza bo'sh.");
  let size=0;const chunks=[];
  while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>MAX_BODY){await reader.cancel();return failure(413,'Ariza hajmi juda katta.');}chunks.push(value);}
  const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
 }catch{return failure(400,'Ariza formatini tekshiring.');}
 if(!data||Array.isArray(data)||typeof data!=='object'||Object.keys(data).some(k=>!FIELDS.includes(k))||FIELDS.some(k=>typeof data[k]!=='string'))return failure(400,'Ariza maydonlarini tekshiring.');
 const lead=Object.fromEntries(FIELDS.map(k=>[k,data[k].trim()]));
 const limits={name:120,company:200,phone:40,email:254,task:4000,page:200};
 if(FIELDS.some(k=>!lead[k]||lead[k].length>limits[k]||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(lead[k])))return failure(400,"Barcha maydonlarni to'g'ri to'ldiring.");
 if(!/^\+?[0-9][0-9 ()-]{6,38}$/.test(lead.phone)||!/^[0-9]{7,15}$/.test(lead.phone.replace(/\D/g,'')))return failure(400,'Telefon raqamini tekshiring.');
 if(/[\r\n]/.test(data.email)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))return failure(400,'Email manzilini tekshiring.');
 if(!/^\/(?:[a-z0-9][a-z0-9/-]*)?$/.test(lead.page)||lead.page.includes('//')||lead.page.includes('..'))return failure(400,'Sahifa manzilini tekshiring.');
 if((request.headers.get('X-Form-Trap')||'').trim())return failure(400,"Ariza tekshiruvdan o'tmadi.",'BOT_TRAP');
 if(isScannerOrJunkLead(lead))return failure(400,"Haqiqiy aloqa ma'lumotlarini kiriting.",'SPAM_REJECTED');
 const nonce=request.headers.get('Idempotency-Key')||'';
 // Validate ordinary payloads first, preserving the existing invalid-input boundary.
 if(!UUID.test(nonce))return failure(400,"Yuborish kaliti noto'g'ri. Sahifani yangilang.",'INVALID_IDEMPOTENCY_KEY');
 if(typeof env?.TURNSTILE_SECRET==='string'&&env.TURNSTILE_SECRET.length>0){
  const dwellHeader=request.headers.get('X-Form-Dwell-Ms');
  const dwellMs=dwellHeader!==null&&Number.isFinite(Number(dwellHeader))?Number(dwellHeader):-1;
  const ua=(request.headers.get('user-agent')||'').trim();
  const botUa=/\b(curl|wget|python|httpx|aiohttp|axios|node-fetch|postman|insomnia|acunetix|nikto|sqlmap|nmap|nuclei|masscan|go-http-client|headlesschrome)\b/i.test(ua);
  const token=request.headers.get('X-Turnstile-Token')||request.headers.get('cf-turnstile-response')||'';
  const needsChallenge=request.headers.get('X-Lead-Challenge')==='1'||dwellMs<900||!ua||botUa||token.length>0;
  if(needsChallenge){
   const ok=await verifyTurnstile(env,token,request.headers.get('cf-connecting-ip')||'');
   if(!ok)return failure(403,"Robot emasligingizni tasdiqlang (Cloudflare Turnstile) va qayta urining.",'CHALLENGE_REQUIRED');
  }
 }
 if(!leadCaptureAvailable(env))return failure(503,"Ariza qabul qilish hozir ishlamayapti. Telegram yoki email orqali bog'laning.",'UNAVAILABLE');
 try{
  const stub=env.LEAD_DELIVERY.get(env.LEAD_DELIVERY.idFromName(nonce.toLowerCase()));
  return await stub.fetch(new Request('https://lead.internal/',{method:'POST',headers:{'content-type':'application/json','Idempotency-Key':nonce.toLowerCase()},body:JSON.stringify(lead)}));
 }catch{return failure(503,"Yuborish tasdig'i olinmadi. Shu arizani qayta tekshiring yoki biz bilan bog'laning.",'DELIVERY_UNCONFIRMED');}
}
export async function onRequestGet({env}={}){return json({available:leadCaptureAvailable(env)});}
