// What the app asks of the island: showing it, decorating it, dressing the pebbles. Prop places are in island units.
const Island=(()=>{
const U=Walk.U,R=Walk.wide9,TALL=Walk.tall,P=Walk.PLAN,{hypot,max,min,sin,cos}=Math,TAU=Math.PI*2;
let act=()=>{},ed=null,data=null,ready=false,held=null,drag={},active=new Map(),moved=false,span=0,key='';
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),soft=c=>'#'+hex(c).map(v=>Math.round(v+(255-v)*.52).toString(16).padStart(2,'0')).join('');
// Room to stand things: on the lawn, clear of what is built there and of the places one walks up to.
const KEEP=[[...P.start,1],[-2.65,.05,.6],[1.2,2.7,.85],[2.6,2.05,.7],[0,.6,.9],[0,2.6,.9],...P.spots.map(s=>[...s.stand,.7])];
function open(n,x,z,skip,items){
 const a=x/U,b=z/U,r=R[n]*.5/U;if(hypot(a/5.8,b/3.85)>1-r*.12)return false;
 for(const [p,q,s] of Walk.solid())if(hypot(a-p,b-q)<s+r+.06)return false;const H=Walk.house();if(a>H[0]-r-.06&&a<H[2]+r+.06&&b>H[1]-r-.06&&b<H[3]+r+.3)return false;
 for(const [p,q,s] of KEEP)if(hypot(a-p,b-q)<s+r*.6)return false;
 return items.every((o,i)=>i===skip||hypot(o[1]-x,o[2]-z)>(R[n]+R[o[0]])*.55)
}
function snap(n,x,z,skip=-1,items=ed?.items||[]){
 if(hypot(x/U/6.6,z/U/4.7)>1)return null;if(open(n,x,z,skip,items))return[x,z];
 for(let r=.15;r<3.4;r+=.15)for(let j=0;j<28;j++){const a=x+r*sin(TAU*j/28),b=z+r*cos(TAU*j/28);if(open(n,a,b,skip,items))return[a,b]}return null
}
const girth=n=>n===3||n===4?0:n===5?.12:R[n]*.6/U;
const list=()=>(data?.items||[]).map(([n,x,z,a],i)=>{const d=drag[i];return{id:'prop'+i,mesh:'prop'+n,x:(d?d[0]:x)/U,z:(d?d[1]:z)/U,y:d?d[2]:0,a:a||0,r:d?0:girth(n)}});
function things(){
 const l=[...(P.scroll?[{id:'scroll',mesh:'scroll',x:P.log[0],z:P.log[1],a:-.15,s:1.02}]:[]),{id:'our',mesh:(data?.flag?.turn?'own-':'our-')+(data?.flag?.shape||'v'),x:P.flag[0],z:P.flag[1],a:-.12},...list()];
 const o=ed&&data.items[ed.idx];if(o&&!ed.wear)l.push({id:'sel',mesh:'sel',x:o[1]/U,z:o[2]/U,s:max(.5,R[o[0]]*.9)});return l
}
function apply(d,who,e){
 data=d;ed=e;drag={};const looks=[];looks[who.id]=who;looks[d.mate.id]=d.mate;
 Walk.tint([d.flag.me,d.flag.you,d.roof,soft(d.flag.me),soft(d.flag.you)]);Walk.dress(looks.map(l=>({id:l.id,look:l.look})));if(key!==''+who.id){key=''+who.id;Walk.phone(who.id)}Walk.edit(e);Play.scene()
}
const local=e=>{const r=Walk.canvas().getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function pick([x,y]){const k=Walk.scale();return data.items.map(([n,a,b],i)=>{const p=Walk.at(a/U,b/U,TALL[n]*.47);return[i,hypot((x-p[0])/max(20,k*R[n]),(y-p[1])/max(20,k*(TALL[n]*.46+R[n]*.36)))]}).filter(v=>v[1]<1).sort((a,b)=>a[1]-b[1])[0]?.[0]}
// Fingers on the island while decorating: one moves the view, two bring it nearer, and a clear twist turns it.
let twist=null,flick=null,tap9=null,dz9=null,since9=0;const mid=()=>{const v=[...active.values()];return[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]},slant=()=>{const[a,b]=[...active.values()];return Math.atan2(b[1]-a[1],b[0]-a[0])};
const hands={
 down(e){if(e.isPrimary)active.clear();active.set(e.pointerId,local(e));since9=e.timeStamp;{const[x,y]=local(e);dz9=active.size===1&&!ed.wear&&tap9&&e.timeStamp-tap9.t<240&&hypot(x-tap9.x,y-tap9.y)<28?{x,y,on:false}:null;tap9=null}moved=active.size>1;span=0;flick=null;twist=active.size===2?{from:slant(),on:false,at:mid()}:null;Walk.touch(active.size);if(moved&&held){held=null;drag={};act('drop',null)}else if(!moved&&!ed.wear&&!dz9){const i=pick(local(e));if(i!==undefined){const g=Walk.ground(...local(e),.6),o=data.items[i];held={id:i,n:o[0],dx:o[1]-g[0]*U,dz:o[2]-g[1]*U}}}},
 move(e){
  const was=active.get(e.pointerId);if(!was)return;const p=local(e),x=p[0]-was[0],y=p[1]-was[1];
  if(dz9&&active.size===1){const a=Math.abs(p[0]-dz9.x),b=Math.abs(p[1]-dz9.y);if(!dz9.on&&Math.max(a,b)<10)return;if(dz9.on||b>a*1.6){active.set(e.pointerId,p);if(dz9.on)Walk.zoom(Math.exp(-y*.0085),dz9.x,dz9.y);dz9.on=moved=true;return}dz9=null}
  if(held){if(!held.moved){if(hypot(x,y)<6)return;held.moved=moved=true;act('lift',held.id)}const g=Walk.ground(...p,.6);held.spot=snap(held.n,g[0]*U+held.dx,g[1]*U+held.dz,held.id);if(!act('hover',{x:e.clientX,y:e.clientY})&&held.spot)shift(held.id,...held.spot,.113);return}
  if(!moved&&hypot(x,y)<4)return;moved=true;active.set(e.pointerId,p);
  if(active.size>1){const[a,b]=[...active.values()],s=hypot(a[0]-b[0],a[1]-b[1]);if(span)Walk.zoom(s/span,...(ed.wear?[]:twist?.at||mid()));span=s;if(twist){let t=slant()-twist.from;t=Math.atan2(Math.sin(t),Math.cos(t));if(!twist.on&&Math.abs(t)>.21)twist={...twist,on:true,from:slant()};else if(twist.on){Walk.rotate(-t,0);twist.from=slant()}}}else if(ed.wear){Walk.spin(x*.012);Walk.rotate(0,y*.004)}else if(!twist){Walk.pan(x,y);const n=performance.now(),g=Math.max(8,n-(flick?.t||n-16));flick={t:n,x:(flick?.x||0)*.4+x/g*600,y:(flick?.y||0)*.4+y/g*600}}
 },
 up(e){
  if(!active.delete(e.pointerId))return;Walk.touch(active.size);const h=held;held=null;if(flick&&!active.size&&performance.now()-flick.t<60)Walk.throw9(flick.x,flick.y);flick=null;if(!active.size)twist=null;
  if(h?.moved){drag={};if(e.type==='pointercancel')return act('drop',null);const g=girth(h.n);
   // Nothing may shut off the way to a hiding place, the pier or the beach.
   let ok=h.spot;if(ok&&g){const keep=data.items[h.id];data.items[h.id]=[h.n,99,99,0];Play.scene();ok=Walk.reach(h.spot[0]/U,h.spot[1]/U,g)?h.spot:null;data.items[h.id]=keep;if(!ok)Play.note('여긴 돌멩이가 지나는 길이야')}
   return act('drop',{id:h.id,spot:ok,x:e.clientX,y:e.clientY})}
  dz9=null;if(moved||e.type==='pointercancel')return;if(h)return act('select',h.id);
  const[x,y]=local(e);tap9=e.timeStamp-since9<220?{t:e.timeStamp,x,y}:null;const far=o=>{const p=Walk.at(o.x,o.z,.5);return hypot(p[0]-x,p[1]-y)},a=far(Walk.me()),b=far(Walk.you());min(a,b)<max(26,Walk.scale()*.9)?act('stone',a<b?'me':'you'):act('select',-1)
 }
};
function shift(id,x,z,up=0){drag[id]=[x,z,up];Play.scene()}
return{hands,things,editing:()=>!!ed,wearing:()=>!!ed?.wear,
 label(){},init(canvas,pins,fn){act=fn;ready=Play.boot(canvas)},ready:()=>ready,revive(){try{ready=Walk.revive()}catch(e){console.error(String(e));ready=false}return ready},setSky:(...a)=>ready&&Walk.setSky(...a),setSeason:(...a)=>ready&&Walk.setSeason(...a),
 show(d,who,e,reset){if(!ready)return;Walk.start();if(reset&&!e)Walk.seat();apply(d,who,e);Play.enter(reset)},hide(){Walk.stop()},rebuild(d,who,e){if(ready)apply(d,who,e)},
 greet(on,one){Walk.greet(on,one)},drop(w,fn){Walk.drop(w,fn)},falling:()=>Walk.falling(),
 spot(n,x,y,skip,from){const it=data.items;if(from)return snap(n,...from,skip,it);const r=Walk.canvas().getBoundingClientRect(),g=Walk.ground(x-r.left,y-r.top,.6);return snap(n,g[0]*U,g[1]*U,skip,it)},shift,
 settleItems(items){const out=[];for(const[n,x,z,a]of items){const p=snap(n,x,z,-1,out);if(p)out.push([n,...p,a||0])}return out},
 topOf(i){const o=data.items[i];return o&&Walk.at(o[1]/U,o[2]/U,TALL[o[0]]+.3)},where(k){const o={log:[...P.log,1.3],flag:[...P.flag,3.2]}[k];return o&&Walk.at(...o)},
 picture(w=430){const c=document.createElement('canvas'),[W,H]=Walk.size();if(!W)return'';c.width=w;c.height=Math.round(w*H/W);c.getContext('2d').drawImage(Walk.canvas(),0,0,c.width,c.height);return c.toDataURL('image/jpeg',.82)}}
})();
