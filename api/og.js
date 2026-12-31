// The title and the picture a page gives itself, for a link just pasted. It reads only the first part of public web pages, and hands back nothing but that title or, when asked for it, that one picture.
const http=require('http'),https=require('https'),dns=require('dns'),net=require('net');
const MAX=1500*1024,PIC=3*1024*1024,WAIT=8000,HOPS=4;
const list=new net.BlockList();
for(const[a,n]of[['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],['203.0.113.0',24],['224.0.0.0',4],['240.0.0.0',4]])list.addSubnet(a,n,'ipv4');
// Of the newer addresses only the public range is allowed, and none that carries an old address inside.
const pub6=new net.BlockList();pub6.addSubnet('2000::',3,'ipv6');const odd6=new net.BlockList();for(const[a,n]of[['2001::',23],['2001:db8::',32],['2002::',16]])odd6.addSubnet(a,n,'ipv6');
const open=(ip,v=net.isIP(ip))=>v===4?!list.check(ip,'ipv4'):v===6&&pub6.check(ip,'ipv6')&&!odd6.check(ip,'ipv6');
// The address is judged at the very moment of connecting, so a name cannot point elsewhere in between.
const lookup=(host,o,cb)=>dns.lookup(host,{all:true},(e,l)=>{if(e)return cb(e);const ok=l.filter(x=>open(x.address));if(!ok.length||ok.length!==l.length)return cb(new Error('closed'));o.all?cb(null,ok):cb(null,ok[0].address,ok[0].family)});
const good=t=>{const u=new URL(t);if(!/^https?:$/.test(u.protocol)||u.username||u.password||u.port&&!/^(80|443)$/.test(u.port))throw new Error('closed');const h=u.hostname.replace(/^\[|\]$/g,'');if(net.isIP(h)&&!open(h))throw new Error('closed');return u};
const TYPES={page:/html/i,pic:/^image\/(jpe?g|png|webp|gif|avif)\b/i,data:/json/i};
const get=(t,end,as='page',hops=HOPS)=>new Promise((ok,no)=>{
 const u=good(t),q=(u.protocol==='https:'?https:http).get(u,{lookup,headers:{'user-agent':'Mozilla/5.0 (compatible; moolsujebi-link-title/1.0)',accept:{page:'text/html,application/xhtml+xml',pic:'image/webp,image/jpeg,image/png,image/*;q=0.5',data:'application/json'}[as],'accept-language':'ko,en;q=0.7','accept-encoding':'identity'}},r=>{
  const to=r.headers.location;if(r.statusCode>=300&&r.statusCode<400&&to){r.destroy();if(!hops)return no(new Error('far'));let n;try{n=new URL(to,u).href}catch(e){return no(e)}return get(n,end,as,hops-1).then(ok,no)}
  const type=r.headers['content-type']||'';if(r.statusCode!==200||!TYPES[as].test(type)){r.destroy();return no(new Error(r.statusCode===200?'type':'h'+r.statusCode))}
  const l=[];let n=0;const done=()=>ok({type,body:Buffer.concat(l),url:u});r.on('data',d=>{l.push(d);n+=d.length;if(n>(as==='pic'?PIC:MAX)){if(as!=='page')no(new Error('big'));else done();r.destroy()}});r.on('end',done);r.on('error',no)});
 q.setTimeout(Math.max(1,end-Date.now()),()=>q.destroy(new Error('slow')));q.on('error',no)});
const NAMES={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',middot:'·',hellip:'…',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”'};
const plain=t=>t.replace(/&(?:#x([\da-f]+)|#(\d+)|(\w+));/gi,(m,h,d,n)=>{if(n)return NAMES[n.toLowerCase()]??m;const c=h?parseInt(h,16):+d;return c>31&&c<=0x10ffff&&!(c>=0xd800&&c<0xe000)?String.fromCodePoint(c):' '}).replace(/\s+/g,' ').trim();
const text=({type,body})=>{const head=body.subarray(0,4096).toString('latin1'),c=(type.match(/charset=["']?([\w-]+)/i)||head.match(/<meta[^>]+charset=["']?([\w-]+)/i)||[])[1]||'utf-8';try{return new TextDecoder(c).decode(body)}catch{return body.toString('utf8')}};
// A name that says only which site it is, or that one must log in, helps nobody.
const EMPTY=/^((?:log ?in|sign ?in|로그인)(?:\s*[•·|:–—-].*)?|instagram|facebook|네이버|네이버 ?(?:지도|플레이스)|naver ?maps?|카카오 ?맵|kakao ?maps?|google ?(?:지도|maps)|access denied|just a moment.*|attention required.*|\d{3}\b.*|error|에러|오류)$/i;
const metasOf=html=>{
 const metas={};for(const m of html.match(/<meta\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi)||[]){const at={};for(const a of m.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g))at[a[1].toLowerCase()]=a[2]??a[3]??a[4];const k=(at.property||at.name||'').toLowerCase();if(k&&at.content&&!metas[k])metas[k]=at.content}
 return metas
},title=(html,metas=metasOf(html))=>{
 for(const t of[metas['og:title'],metas['twitter:title'],(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)||[])[1]]){const s=plain(t||'');if(s&&!EMPTY.test(s))return[...s].slice(0,120).join('')}return''
},
image=(html,at,metas=metasOf(html))=>{for(const k of['og:image:secure_url','og:image','og:image:url','twitter:image','twitter:image:src'])if(metas[k])try{return new URL(plain(metas[k]),at).href}catch{}return''};
// Some places hand out the title and the picture themselves, at an address meant for that. A Naver blog keeps both only on its page for phones.
const ASK=[[/(^|\.)(youtube\.com|youtu\.be)$/,'https://www.youtube.com/oembed?format=json&url='],[/(^|\.)tiktok\.com$/,'https://www.tiktok.com/oembed?url='],[/(^|\.)vimeo\.com$/,'https://vimeo.com/api/oembed.json?url=']];
// An Instagram post is shown only in Instagram's own frame: neither its words nor its picture are read here. A shared link is only asked which post it leads to.
const POST=/\/(p|reel|reels|tv)\/([\w-]{5,})/,isInsta=u=>/(^|\.)instagram\.com$/.test(u.hostname);
const hop=(t,end,said)=>new Promise((ok,no)=>{const u=good(t),q=(u.protocol==='https:'?https:http).get(u,{lookup,headers:{'user-agent':'Mozilla/5.0 (compatible; moolsujebi-link-title/1.0)',accept:'text/html','accept-language':'ko,en;q=0.7'}},r=>{const to=r.headers.location;said?.(r.statusCode);r.destroy();ok(to?new URL(to,u):null)});q.setTimeout(Math.max(1,end-Date.now()),()=>q.destroy(new Error('slow')));q.on('error',no)});
const post=async(u,end)=>{for(let i=0;i<=HOPS&&u&&isInsta(u);i++){const m=(u.pathname+' '+(u.searchParams.get('next')||'')).match(POST);if(m)return{kind:m[1]==='p'?'p':'reel',id:m[2]};u=await hop(u.href,end)}return null};
// A place on Naver's map: the short link leads to an address that carries the number of the place, and the page of that number says its name and where it is.
const isNaver=u=>/(^|\.)(naver\.me|map\.naver\.com|place\.naver\.com)$/.test(u.hostname),
number=u=>{let s=u.href;for(let i=0;i<2;i++)try{s=decodeURIComponent(s)}catch{break}const m=s.match(/(?:place\.naver\.com\/[a-z]+|\/(?:entry\/)?place)\/(\d{5,})/)||s.match(/[?&](?:pinId|placeId|id|code)=(\d{5,})/);return m?m[1]:''},
place=async(u,end,seen,said)=>{for(let i=0;i<=HOPS&&u&&isNaver(u);i++){seen?.(u);const n=number(u);if(n)return n;u=await hop(u.href,end,said)}return''},
spot=html=>{const a=html.match(/"roadAddress"\s*:\s*"((?:[^"\\]|\\.)+)"/)||html.match(/"address"\s*:\s*"((?:[^"\\]|\\.)+)"/);let note='';if(a)try{note=plain(JSON.parse('"'+a[1]+'"')).slice(0,200)}catch{}
 return{title:title(html).replace(/\s*[:\-–|·]\s*(네이버.*|naver.*)$/i,'').trim(),note}};
// A place on Google's map: the shared link leads to an address that itself holds the name and where it is. Only that address is read: the page itself, without its programs, says neither. An address without a name is followed one step further.
const isGoogle=u=>/^(maps\.app\.goo\.gl|goo\.gl|g\.co|consent\.google\.[a-z.]+)$/.test(u.hostname)||/^maps\.google\.[a-z.]+$/.test(u.hostname)||/^(www\.)?google\.[a-z.]+$/.test(u.hostname)&&/^\/maps\b/.test(u.pathname),
POINT=/^[-+\d.°'"NSEW\s,]+$/i,
// "name, address"; a Korean address may also stand before or right after the name.
apart=s=>{s=plain(s).replace(/대한민국\s+/,'');if(!s||POINT.test(s)||/^place_id:/i.test(s))return null;const m=s.match(/^(.+?)(?:,\s+|\s+·\s+)(.+)$/);if(m&&!/^\d+(-\d+)?$/.test(m[1]))return{title:m[1].slice(0,120),note:m[2].slice(0,200)};
 const k=s.match(/^((?:대한민국\s+)?\S+(?:도|시)\s.*?(?:로|길|동|리|가)\s?\d+(?:-\d+)?)\s+(.+)$/);return k?{title:k[2].slice(0,120),note:k[1].slice(0,200)}:{title:s.slice(0,120),note:''}},
named=u=>{const m=u.pathname.match(/\/maps\/(?:place|search)\/([^/@]+)/);let s=u.searchParams.get('q')||u.searchParams.get('query')||'';if(m)try{s=decodeURIComponent(m[1].replace(/\+/g,' '))}catch{}return apart(s)},
google=async(u,end)=>{
 for(let i=0;i<=HOPS&&u&&isGoogle(u);i++){
  const on=/^consent\./.test(u.hostname)&&u.searchParams.get('continue')||u.searchParams.get('link');if(on){u=good(on);continue}
  const n=named(u);if(n)return{...n,image:''};if(/google\./.test(u.hostname)&&!/^maps\.google\./.test(u.hostname)&&!/^\/maps\/place\//.test(u.pathname))break;
  u=await hop(u.href,end)}
 return{title:'',image:''}};
// Should Naver not answer, an address that was reached by looking for a place still holds what was looked for.
const sought=u=>{let s=u.searchParams.get('title')||'';const m=u.pathname.match(/\/search\/([^/]+)/);if(!s&&m)try{s=decodeURIComponent(m[1].replace(/\+/g,' '))}catch{}return plain(s).slice(0,120)};
const look=async(t,end)=>{
 const u=good(t);if(isGoogle(u))return google(u,end);if(isInsta(u)){const p=await post(u,end);return{title:'',image:'',...(p?{link:'https://www.instagram.com/'+p.kind+'/'+p.id+'/'}:{})}}
 let why='';if(isNaver(u)){let at=u,st='';const n=await place(u,end,x=>at=x,x=>st=x).catch(e=>{why='A-'+e.message;return''});if(!n)why||='B-'+st+'-'+at.hostname.split('.')[0]+at.pathname.replace(/[^/]{12,}|\d+/g,'*').slice(0,24);if(n)try{const page=await get('https://m.place.naver.com/place/'+n+'/home',end),html=text(page),s=spot(html);if(s.title)return{...s,image:image(html,page.url)};why='C-'+html.length}catch(e){why='D-'+(e.code||e.message)}const s=sought(at);if(s||n)return{title:s,image:'',why}}
 const ask=ASK.find(a=>a[0].test(u.hostname));if(ask)try{const d=JSON.parse(text(await get(ask[1]+encodeURIComponent(u.href),end,'data')));if(d.title)return{title:[...plain(String(d.title))].slice(0,120).join(''),image:String(d.thumbnail_url||'')}}catch{}
 if(u.hostname==='blog.naver.com')u.hostname='m.blog.naver.com';let page;try{page=await get(u.href,end)}catch(e){if(why)return{title:'',image:'',why};throw e}const html=text(page);const name=title(html);
 // A page that has no name of its own has only the site's own sign for a picture.
 return{title:name,image:name?image(html,page.url):'',...(name?{}:{why})}
};
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');const from=req.headers['sec-fetch-site'];
 if(req.method!=='POST'||from&&from!=='same-origin')return res.status(405).json({title:''});
 let t='',pic=false;try{const b=typeof req.body==='string'?JSON.parse(req.body):req.body;t=String(b?.url||'');pic=b?.want==='image'}catch{}
 if(!t||t.length>2000)return res.status(400).json({title:''});
 const end=Date.now()+WAIT,none=()=>pic?res.status(204).end():res.status(200).json({title:''});let stop;
 try{
  await Promise.race([(async()=>{
   const got=await look(t,end);if(!pic)return res.status(200).json({title:got.title,...(got.link?{link:got.link}:{}),...(got.note?{note:got.note}:{}),...(got.why?{why:got.why}:{})});
   if(!got.image)return none();const p=await get(got.image,end,'pic');res.setHeader('Content-Type',p.type.split(';')[0]);res.setHeader('X-Content-Type-Options','nosniff');res.status(200).send(p.body)
  })(),new Promise((_,no)=>stop=setTimeout(()=>no(new Error('slow')),WAIT))])
 }catch{if(!res.headersSent)none()}finally{clearTimeout(stop)}
};
Object.assign(module.exports,{named,apart,sought,isGoogle,spot,number,place,post,title,image,text,open,good});
