// The rules of the four games, kept apart from the screen so they can be checked on their own.
const Rules=(()=>{
const DAY=864e5,KST=324e5,dayOf=t=>new Date(t+KST).toISOString().slice(0,10),noon=d=>Date.parse(d+'T03:00:00Z');
const KINDS=['croissant','daepa','mushroom','cactus','bell','sunflower'];
// Where pearls may lie: open sand, away from the hiding places, the pier and the bottle.
const BEACH=[[-3.03,-4.6],[3.35,-4.2],[-6.35,-1.0],[6.75,-.55],[4.25,3.75],[-3.1,4.35],[1.55,-4.95],[-1.75,-4.95],[-6.5,.9],[6.5,-1.75],[2.6,4.6],[-4.5,3.75],[5.5,3.0],[-5.7,-2.95],[5.7,-3.0],[4.6,-3.95]];
const TARGET=[1150,860,940],LIMIT=1900;
// Every round asks for a finer touch than the one before. How far off, in milliseconds, still earns 9, 7, 5, 3 and 1.
const STEPS=[30,70,130,220,340],FINE=[1,.78,.6],reach=n=>STEPS.map(s=>s*FINE[n]);
const skips=(off,n=0)=>{const d=Math.abs(off),i=reach(n).findIndex(s=>d<=s);return i<0?0:[9,7,5,3,1][i]};
const sum=l=>l.reduce((a,b)=>a+b,0);
// All three throws count together; when they come to the same, the hardest round decides. 0 or 1 for the winner, 2 when all three match.
const winner=(a,b)=>{const x=sum(a),y=sum(b);if(x!==y)return x>y?0:1;for(let i=2;i>=0;i--)if(a[i]!==b[i])return a[i]>b[i]?0:1;return 2};
const shuffle=(l,rnd=Math.random)=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const bottleAt=n=>n===3||n>3&&(n-3)%7===0,untilBottle=n=>n<3?3-n:7-(n-3)%7;
const fresh=(now,rnd)=>{const S={v:4,skew:0,phone:0,recs:[],sora:0,bottles:[],bag:[],pot:null,plants:[],shop:[],cookies:[],duel:null,flag:null,log:[],news:[[],[]],seen:{},left:false,sound:true,nextId:1,order:['croissant',...shuffle(KINDS.slice(1),rnd)]};return S};
// One pearl and one step toward the next bottle for the first thing each person shares on a day, never twice.
function record(S,by,now,d=dayOf(now)){
 if(S.recs.some(r=>r.d===d&&r.by===by))return null;
 const used=S.recs.filter(r=>!r.got).map(r=>r.at),free=BEACH.map((_,i)=>i).filter(i=>!used.includes(i)),r={id:S.nextId++,d,by,at:free.length?free[(S.nextId*5)%free.length]:(S.nextId%BEACH.length),got:null};
 S.recs.push(r);let bottle=null;const n=S.recs.length;
 if(bottleAt(n)){const k=S.bottles.length;if(k>=S.order.length)S.order.push(...shuffle(KINDS));bottle={id:S.nextId++,n,d,kind:S.order[k],opened:null,saw:[false,false]};S.bottles.push(bottle)}
 // Cookies waiting for a day we both fill open now.
 const opened=[];if(S.recs.filter(x=>x.d===d).length===2)for(const c of S.cookies)if(c.cond==='both'&&!c.open){c.open=now;opened.push(c)}
 return{rec:r,bottle,opened}
}
// Whoever picks it up, it goes into the shared purse, once.
function pick(S,id,by,now){const r=S.recs.find(r=>r.id===id);if(!r||r.got)return null;r.got={by,t:now};S.sora++;S.news[1-by].push({d:r.d});const mate=S.recs.find(x=>x.d===r.d&&x.by!==r.by);return{rec:r,pair:!!(mate&&mate.got)}}
// Six lie about; from seven on, five and a heap with the rest.
function beach(S){const l=S.recs.filter(r=>!r.got);if(l.length<7)return l.map(r=>({key:'r'+r.id,ids:[r.id],at:r.at,mesh:'shell'+r.by}));return[...l.slice(0,5).map(r=>({key:'r'+r.id,ids:[r.id],at:r.at,mesh:'shell'+r.by})),{key:'heap'+l[5].id,ids:l.slice(5).map(r=>r.id),at:BEACH.findIndex((_,i)=>!l.slice(0,5).some(r=>r.at===i)),mesh:'heap'}]}
// The one cookie on the island for this person: the earliest whose condition has been met.
const hidden=(S,to)=>S.cookies.filter(c=>c.to===to&&c.how==='isle'&&c.open&&!c.found).sort((a,b)=>a.open-b.open)[0]||null;
const HOUR=36e5,age=(p,now)=>p?now-p.at+(p.water[0]?3*HOUR:0)+(p.water[1]?3*HOUR:0):0;
const stage=(p,now)=>{const h=age(p,now)/HOUR;return h>=24?3:h>=18?2:h>=6?1:0};
return{DAY,HOUR,dayOf,noon,KINDS,BEACH,TARGET,LIMIT,reach,skips,sum,winner,bottleAt,untilBottle,fresh,record,pick,beach,hidden,age,stage}
})();
if(typeof module!=='undefined')module.exports=Rules;
