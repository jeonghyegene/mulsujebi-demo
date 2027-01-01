// 주섬주섬: links, photos and memos the two keep together. The app hands over its own tools: sheets, icons, messages, fields.
const Jus=a=>{
const{$,icon,esc,toast,tell9,sheet,acts,uid,today,plus,date,md,still,shrink}=a,KEY='isle.jus.v1',CATS=['맛집','놀거리','여행','쇼핑','콘텐츠','메모'],NOTE='메모',FREE=10,MOST={photo:10,note:3},DAY=864e5,pal=$('#pal'),root=$('#jus'),
save=()=>{try{localStorage.setItem(KEY,JSON.stringify(J));return true}catch{return false}},mine=()=>a.phone(),name=by=>by===mine()?'나':a.name(),dot=by=>'<i class="jd '+(by===mine()?'me':'you')+'"></i>',wait=ms=>new Promise(ok=>setTimeout(ok,ms));
const gram=t=>/^https?:\/\/([\w-]+\.)*instagram\.com\//i.test(t);
const NONE='미분류',loose=c=>!CATS.includes(c.cat);
let J=null;try{J=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!J?.items){
 const S=(ago,by,kind,o)=>({ago,by,kind,ex:1,...o}),I=(...l)=>l.map(n=>({s:'img/'+n+'.webp'}));
 J={look:'grid',v:2,ai:{m:today().slice(0,7),n:0},items:[
  S(0,1,'link',{cat:'맛집',web:'instagram.com',reel:'o9',from:'pasta.note',title:'꼭 가봐야 할 생면 파스타 맛집 5곳',memo:'두 번째 가게에서 트러플 파스타 먹어보자!'}),
  S(0,0,'link',{cat:'여행',web:'lakewalk.example',title:'호수 한 바퀴 산책 코스',memo:'해 질 때쯤 가면 예쁠 듯',set:I('o3')}),
  S(0,1,'link',{cat:'쇼핑',web:'cleanhome.example',title:'무향 세탁세제 리필 2L, 3개 세트'}),
  S(0,1,'photo',{cat:'맛집',title:'이번 주말 맛집 후보',set:I('o9','o1','o7')}),
  S(0,0,'memo',{cat:'메모',title:'장보기',memo:'우유, 바질, 방울토마토, 올리브오일'}),
  S(0,1,'photo',{cat:'놀거리',title:'빛이랑 꽃, 전시 데이트',set:I('o8')}),
  S(1,0,'link',{cat:'여행',web:'instagram.com',reel:'o2',from:'sea.walk',title:'바다 보이는 산책 코스',memo:'해 질 때쯤 같이 걷고 싶어'}),
  S(1,1,'link',{cat:'콘텐츠',web:'movienight.example',title:'주말에 같이 볼 영화 목록'}),
  S(2,0,'photo',{cat:'놀거리',title:'물레 체험 예약하기',memo:'토요일 오후 2시, 두 명',set:I('d5')}),
  S(2,0,'memo',{memo:'택배 오면 문 앞에 두라고 하기. 경비실에 맡기면 9시 전에 찾아와야 해'}),
  S(8,0,'photo',{cat:'놀거리',title:'노을 보러 가자',set:I('o2','d1')}),
  S(8,1,'link',{cat:'쇼핑',web:'turntable.example',title:'턴테이블 스피커 세트',memo:'거실에 두면 예쁠 듯',set:I('d3')})
 ].map(({ago,...o},i)=>({id:'e'+i,d:plus(today(),-ago),t:Date.now()-ago*DAY-i*6e4,...o}))};save()
}
// Memos were once filed with everyday things, or anywhere else.
{let n=0;for(const c of J.items){if(c.cat==='맛집·카페'){c.cat='맛집';n++}const to=c.kind==='memo'||c.cat==='생활·메모'&&c.kind!=='link'?NOTE:c.kind==='link'&&['생활·메모',NOTE].includes(c.cat)?'':c.cat;if(to!==c.cat){c.cat=to;n++}}if(n)save()}
// Nothing of an Instagram post is kept here but its address. What an earlier version kept is let go.
{let n=0;for(const c of J.items)if(gram(c.url||'')&&c.set?.some(p=>p.og)){c.set=c.set.filter(p=>!p.og);if(!c.set.length)delete c.set;n++}if(n)save()}
// The samples once named real neighbourhoods.
{const W={'이번 주말 연남동 맛집 후보':'이번 주말 맛집 후보','성수에서 꼭 가봐야 할 생면 파스타 5곳':'꼭 가봐야 할 생면 파스타 맛집 5곳','부산에서 하루, 바다 보이는 산책 코스':'바다 보이는 산책 코스','노을 보러 한강 가자':'노을 보러 가자'};let n=0;for(const c of J.items){if(W[c.title]){c.title=W[c.title];n++}if(c.from==='busan.walk'){c.from='sea.walk';n++}}if(n)save()}
// The two sample reels had no category at first.
if(!J.cat0){for(const c of J.items)if(c.ex&&!c.cat&&c.reel)c.cat={o9:'맛집',o2:'여행'}[c.reel]||'';J.cat0=1;save()}
if(J.v!==2){J.v=2;J.ai={m:today().slice(0,7),n:0};save()}
// Pictures live in the browser's own database, in a place apart from the diary's; the list only names them.
const db=a.db('moolsujebi.jus'),pics=new Map,src=p=>p.s.startsWith('p:')?pics.get(p.s.slice(2))||'':p.s;
(async()=>{try{const ids=await db('readonly',t=>t.getAllKeys()),all=await db('readonly',t=>t.getAll()),used=new Set(J.items.flatMap(c=>(c.set||[]).map(p=>p.s.slice(2))));ids.forEach((k,i)=>used.has(k)?pics.set(k,all[i]):db('readwrite',t=>t.delete(k)).catch(()=>{}));if(pics.size)list()}catch{}})();
// Keeps the new pictures of a set, then says how each is named in the list.
const store=async set=>{const l=[];for(const p of set){if(p.s){l.push(p);continue}const id=uid();await db('readwrite',t=>t.put(p.src,id));pics.set(id,p.src);l.push({s:'p:'+id,r:p.r,...(p.og?{og:1}:{})})}return l},
tidy=()=>{const used=new Set(J.items.flatMap(c=>(c.set||[]).map(p=>p.s.slice(2))));for(const k of[...pics.keys()])if(!used.has(k)){pics.delete(k);db('readwrite',t=>t.delete(k)).catch(()=>{})}};

// Where Instagram shows a post in a frame of its own. In a list that frame stands small in the place of the picture; it is seen once the post has said how tall it is, and until then, or when the post is gone, Instagram's sign is.
const insta=u=>{const m=/(?:^|\.)instagram\.com$/i.test(u?.hostname||'')&&u.pathname.match(/\/(p|reel|reels|tv)\/([\w-]+)/);return m?'https://www.instagram.com/'+(m[1]==='p'?'p':'reel')+'/'+m[2]+'/embed/':''},
framed=c=>c.set?.some(p=>!p.og)?'':insta(link(c.url||''))||(c.real?insta(link(c.real)):''),
small=c=>{const e=framed(c);return e?'<span class="jge" aria-hidden="true">'+sign(c)+'<iframe src="'+esc(e)+'" title="인스타그램" loading="lazy" scrolling="no" tabindex="-1" inert></iframe></span>':''};
const V={cat:'전체',who:'전체',type:'전체',order:'최신순',find:false,q:'',top:0},SETS=()=>[['order','순서',['최신순','오래된순']],['who','올린 사람',['전체','나',a.name()]],['type','종류',['전체','링크','사진','메모']]],
ago=d=>Math.round((date(today())-date(d))/DAY),label=d=>['오늘','어제','2일 전','3일 전'][ago(d)]||md(d),
// Reads a search the way people say it: who, when, what kind, and the words left over. Nothing leaves the phone.
SAID=/^(보내준|보내줬던|보낸|올려준|올린|올렸던|담아준|담은|담아둔|저장한|저장해둔|공유한|공유해준|추천한|추천해준|말한|말했던|찾아줘|찾아|보여줘|있는|있던|나온|가고|먹고|보고|사고|싶은|싶다던|싶다고|했던|한|거|것|그|좀|다|전부|모두)$/,TAIL='(이가|에서|에게|한테|으로|이랑|까지|부터|가|이|은|는|을|를|의|에|로|랑|도|과|와|꺼|거|만)?$',
ask=q=>{
 const g={who:-1,when:'',kind:'',words:[]},raw=q.trim().toLowerCase(),her=new RegExp('^'+a.name().toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+TAIL);let m;const all=J.items.map(c=>[c.title,c.memo,web(c),c.cat].join(' ').toLowerCase()).join(' ');
 for(const w of raw.replace(/(지난|저번|이번)\s+주/g,'$1주').split(/\s+/).filter(Boolean)){
  if(SAID.test(w))continue;if(her.test(w))g.who=1-mine();else if(/^(나|내가|내|내꺼|내거|제가|나는|나의)$/.test(w))g.who=mine();
  else if(m=w.match(new RegExp('^(오늘|어제|그저께|이번주|지난주|저번주)'+TAIL)))g.when=m[1].replace('저번','지난');
  else if(m=w.match(new RegExp('^(사진|캡처|스크린샷|링크|메모)'+TAIL)))g.kind=/사진|캡처|스크린샷/.test(m[1])?'사진':m[1];
  else{const cut=w.replace(new RegExp('(집|가게)?'+TAIL),'');g.words.push(!all.includes(w)&&cut.length>1?cut:w)}
 }
 if(raw&&g.who<0&&!g.when&&!g.kind&&!g.words.length)g.words=raw.split(/\s+/);return g
},
// A memo stays one when a photo is added to it.
kindOf=c=>c.kind!=='link'&&c.cat===NOTE?'memo':c.kind,
isKind=(c,k)=>k==='사진'?!!c.set?.some(p=>!p.og):kindOf(c)==={링크:'link',메모:'memo'}[k],
shown=(g,cat=V.cat)=>{const wd=(date(today()).getDay()+6)%7,when=n=>({오늘:n===0,어제:n===1,그저께:n===2,이번주:n<=wd,지난주:n>wd&&n<=wd+7})[g?.when]??true;
 return J.items.filter(c=>(cat==='전체'||(cat===NONE?loose(c):c.cat===cat))&&(V.who==='전체'||name(c.by)===V.who)&&(V.type==='전체'||kindOf(c)==={사진:'photo',링크:'link',메모:'memo'}[V.type])&&(!g||(g.who<0||c.by===g.who)&&when(ago(c.d))&&(!g.kind||isKind(c,g.kind))&&g.words.every(w=>[c.title,c.memo,web(c),c.cat||NONE,name(c.by)].join(' ').toLowerCase().includes(w)))).sort((x,y)=>(V.order==='최신순'?1:-1)*(x.d===y.d?y.t-x.t:x.d<y.d?1:-1))},
hit=(t,g)=>{if(!g?.words.length)return esc(t||'');const by=new RegExp('('+g.words.map(w=>w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi');return(t||'').split(by).filter(Boolean).map(x=>g.words.includes(x.toLowerCase())?'<mark>'+esc(x)+'</mark>':esc(x)).join('')},
// Only web addresses are ever opened. Shared text often has words around its address.
link=t=>{try{const u=new URL(/^https?:\/\//i.test(t.trim())?t.trim():'https://'+t.trim());return/^https?:$/.test(u.protocol)&&/\.[a-z가-힣]{2,}$/i.test(u.hostname)?u:null}catch{return null}},
web=c=>c.web||(c.url?link(c.url)?.hostname.replace(/^www\./,''):'')||'',clip=n=>icon('Link',n),
// What a link is called while nobody has given it a title.
isGram=c=>/(^|\.)instagram\.com$/.test(web(c)),isReel=c=>!!c.reel||/\/(reels?|tv)\//.test(c.real||c.url||''),called=c=>isGram(c)?'인스타그램'+(isReel(c)?' 릴스':/\/(p|share)\//.test(c.real||c.url||'')?' 게시물':''):web(c),
// An Instagram post has no picture here, so Instagram's own sign stands before its title. The sign is the file of simple-icons (CC0), unchanged.
// Other places have theirs too, each in its own colour and just as its file in simple-icons is.
MARKS=[[/(^|\.)instagram\.com$/,'#e1306c','M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
 [/(^|\.)(youtube\.com|youtu\.be)$/,'#ff0000','M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
 [/(^|\.)naver\.(com|me)$/,'#03c75a','M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845Z'],
 [/(^|\.)(maps\.google\.[a-z.]+|maps\.app\.goo\.gl)$/,'#4285f4','','<path fill="#34a853" d="M70.585 271.865a371 371 0 0 1 28.911 42.642c7.374 13.982 10.448 23.463 15.837 40.31c3.305 9.308 6.292 12.086 12.714 12.086c6.998 0 10.173-4.726 12.626-12.035c5.094-15.91 9.091-28.052 15.397-39.525c12.374-22.15 27.75-41.833 42.858-60.75c4.09-5.354 30.534-36.545 42.439-61.156c0 0 14.632-27.035 14.632-64.792c0-35.318-14.43-59.813-14.43-59.813l-41.545 11.126l-25.23 66.451l-6.242 9.163l-1.248 1.66l-1.66 2.078l-2.914 3.319l-4.164 4.163l-22.467 18.304l-56.17 32.432z"/><path fill="#fbbc04" d="M12.612 188.892c13.709 31.313 40.145 58.839 58.031 82.995l95.001-112.534s-13.384 17.504-37.662 17.504c-27.043 0-48.89-21.595-48.89-48.825c0-18.673 11.234-31.501 11.234-31.501l-64.489 17.28z"/><path fill="#4285f4" d="M166.705 5.787c31.552 10.173 58.558 31.53 74.893 63.023l-75.925 90.478s11.234-13.06 11.234-31.617c0-27.864-23.463-48.68-48.81-48.68c-23.969 0-37.735 17.475-37.735 17.475v-57z"/><path fill="#1a73e8" d="M30.015 45.765C48.86 23.218 82.02 0 127.736 0c22.18 0 38.89 5.823 38.89 5.823L90.29 96.516H36.205z"/><path fill="#ea4335" d="M12.612 188.892S0 164.194 0 128.414c0-33.817 13.146-63.377 30.015-82.649l60.318 50.759z"/>']],
// The solid N fills its box to the corners and looked larger than the others, so it stands a little inside it.
sign=c=>{const h=web(c),m=h&&(MARKS.find(m=>m[0].test(h))||/^(www\.)?google\.[a-z.]+$/.test(h)&&/\/maps\b/.test(c.real||c.url||'')&&MARKS[3]);return m?'<svg class="jgm" style="--g:'+m[1]+'" viewBox="'+(m[3]?'-66 -11 388 388':m[1]==='#03c75a'?'-3.5 -3.5 31 31':'0 0 24 24')+'" fill="currentColor" aria-hidden="true">'+(m[3]||'<path d="'+m[2]+'"/>')+'</svg>':''},
head=()=>V.find?'<div class="jq"><label class="in9">'+icon('Search',19)+'<input id="jq" type="text" enterkeyhint="search" autocomplete="off" aria-label="찾을 말" placeholder="제목, 메모, 이름으로 찾기" value="'+esc(V.q)+'"><button data-do="jwipe" aria-label="검색어 지우기"'+(V.q?'':' hidden')+'>'+icon('X',19)+'</button></label><button data-do="junfind">닫기</button></div>'
 :'<div class="hd"><h1>주섬주섬</h1><div class="hr"><button class="dt" data-do="jfind" aria-label="찾기">'+icon('Search',22)+'</button><button class="dt" data-do="jfilter" aria-label="보기 설정">'+icon('Sliders',22)+(V.who!=='전체'||V.type!=='전체'||V.order!=='최신순'?'<i></i>':'')+'</button><div class="sg9 jv" role="radiogroup" aria-label="보기 방식" style="--n:2;--i:'+(J.look==='grid'?0:1)+'"><i></i><button role="radio" data-do="jlook" data-v="grid" aria-label="썸네일로 보기" aria-checked="'+(J.look==='grid')+'">'+icon('LayoutGrid',18)+'</button><button role="radio" data-do="jlook" data-v="list" aria-label="목록으로 보기" aria-checked="'+(J.look!=='grid')+'">'+icon('List',19)+'</button></div></div></div>',
many=c=>c.set?.length>1?c.set.length:0,
// What has become a plan carries its day. A place to go to without one offers to make it, once it is opened.
GO=['맛집','놀거리','여행'],free9=c=>GO.includes(c.cat)&&!a.plan?.(c.id),
when9=c=>{const p=a.plan?.(c.id);return p?'<span class="jp9'+(p.past?' old':'')+'">'+icon('CalendarDays',13)+ +p.d.slice(5,7)+'월 '+ +p.d.slice(8)+'일</span>':''},
// A memo is always filed under memos, and nothing else is.
isNote=x=>x.kind==='memo'||x.cat===NOTE||!!F&&x===F.note,
card=(c,g)=>{const d9=when9(c),e=small(c),p=e?null:c.set?.[0],top='<span class="jt">'+dot(c.by)+'<span class="jct">'+esc(c.cat||'')+'</span>'+(d9||(many(c)?'<span class="jn">'+icon('Copy',12)+many(c)+'</span>':''))+'</span>',w=web(c)?'<span class="jw">'+clip(14)+'<span>'+esc(web(c))+'</span></span>':'',gr=isGram(c),t=c.title||(p||e?c.memo:'')||(gr?called(c):''),ig=!p&&gr;
 return'<button class="jk'+(p||e?' ph'+(t||w?'':' bare'):ig?' ig':c.kind==='memo'?' me0':'')+(c.id===fresh?' jnew':'')+'" data-do="jsee" data-id="'+c.id+'" aria-label="'+esc([name(c.by),c.cat,c.title||c.memo||(c.url?called(c):web(c))].filter(Boolean).join(', '))+'">'+(p||e?(e||'<img src="'+src(p)+'" alt="" decoding="sync">')+top+'<span class="jf0">'+w+'<b>'+(t?sign(c):'')+hit(t,g)+'</b></span>':top+(t||c.kind==='link'&&!c.memo?'<b>'+sign(c)+hit(t||called(c),g)+'</b>':'')+(c.memo&&(c.kind==='memo'||!c.title)?'<p>'+hit(c.memo,g)+'</p>':'')+w)+'</button>'},
row=(c,g)=>{const e=small(c),p=e?null:c.set?.[0];return'<button class="jr'+(c.id===fresh?' jnew':'')+'" data-do="jsee" data-id="'+c.id+'"><span>'+(c.title||isGram(c)||c.kind==='link'&&!c.memo?'<b>'+sign(c)+hit(c.title||called(c),g)+'</b>':c.memo?'':'<b class="no">제목 없는 사진</b>')+'<span class="jm0">'+dot(c.by)+'<em>'+esc(name(c.by))+'</em>'+(c.cat?'<span>'+esc(c.cat)+'</span>':'')+(web(c)?'<span class="jw">'+clip(14)+'<span>'+esc(web(c))+'</span></span>':'')+'</span>'+(c.memo?'<p>'+hit(c.memo,g)+'</p>':'')+when9(c)+'</span>'+(e?'<span class="jh0">'+e+'</span>':p?'<span class="jh0"><img src="'+src(p)+'" alt="" decoding="sync">'+(many(c)?'<span class="jn">'+many(c)+'장</span>':'')+'</span>':'')+'</button>'};
let fresh='';
// The words being typed are left alone: only what lies below them is drawn anew.
// What nobody has put anywhere has a place of its own at the end, for as long as there is any.
const tabs=()=>['전체',...CATS,...(J.items.some(loose)?[NONE]:[])],asked=()=>V.find&&V.q.trim(),
// What one category shows, so that a neighbour can be laid beside the one in view.
inside=cat=>{
 const g=asked()?ask(V.q):null,l=shown(g,cat),days=[...new Set(l.map(c=>c.d))],said=g&&[g.who<0?'':name(g.who),g.when.replace('이번주','이번 주'),g.kind].filter(Boolean);
 return(said?.length?'<div class="jy" role="status">'+(g.who<0?'':dot(g.who))+'<span>'+esc([...said,...g.words].join(', '))+'</span><b>'+l.length+'개</b></div>':'')+
 (l.length?days.map(d=>{const r=l.filter(c=>c.d===d);return'<section class="jday"><h2>'+label(d)+'</h2>'+(J.look==='grid'?'<div class="jg">'+r.map(c=>card(c,g)).join('')+'</div>':r.map(c=>row(c,g)).join(''))+'</section>'}).join('')
 :'<div class="je">'+icon('Bundle',44)+(g?'<b>찾은 게 없어요</b><p>다른 말로 찾아보세요.</p>':(V.who!=='전체'||V.type!=='전체')&&J.items.length?'<b>여기엔 맞는 게 없어요</b><p>보기 설정에서 골라둔 것만 보고 있어요.</p><button class="pl9 jun" data-do="junset">모두 보기</button>':'<b>둘이 가고 싶은 곳이 있나요?</b><p>링크나 캡처를 담아보세요.\n다른 앱에서 바로 공유해도 돼요.</p>')+'</div>')
},
// The chosen chip comes to the middle of its row.
chips=(smooth=true)=>{const c=root.querySelector('.jc');if(!c)return;let on;for(const b of c.children){const v=b.dataset.v===V.cat;b.setAttribute('aria-pressed',v);if(v)on=b}c.scrollTo({left:on.offsetLeft+on.offsetWidth/2-c.clientWidth/2,behavior:smooth&&!still?'smooth':'auto'})};
function list(){
 const box=root.querySelector('.jl');if(!box)return;sw=null;
 if(V.find&&!asked())return void(box.innerHTML='<div class="jl0"><h2>이렇게 찾아보세요</h2>'+[a.jo('이','가')+' 보내준 파스타','지난주 사진','장보기'].map(t=>'<button data-do="jword" data-v="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div>');
 if(!tabs().includes(V.cat))V.cat='전체';
 const was=box.querySelector('.jc');if(was?.children.length!==tabs().length)box.innerHTML='<div class="opt9 jc">'+tabs().map(n=>'<button data-do="jcat" data-v="'+n+'">'+n+'</button>').join('')+'</div><div class="jsw"></div>';
 const e=box.querySelector('.jsw');e.style.transform='';e.innerHTML=inside(V.cat);chips(false)
}
// ---------- Swiping from one category to the next
// The neighbour lies beside the list in view and both follow the finger. A tap on a chip goes the same way.
let sw=null,ate=-999;
const app=$('#app'),box=()=>root.querySelector('.jsw'),
// How far the page may be scrolled before the chips stay at its top. A new category begins right below them.
stick=()=>{const l=root.querySelector('.jl');return Math.max(0,l.getBoundingClientRect().top-app.getBoundingClientRect().top+app.scrollTop+4)},
lay=to=>{if(sw.side?.dataset.v===to)return;sw.side?.remove();sw.side=null;if(!to)return;const e=document.createElement('div'),n=tabs().indexOf(to)>tabs().indexOf(V.cat)?1:-1;e.className='jside';e.dataset.v=to;e.inert=true;e.innerHTML=inside(to);
 // As tall as it will be once it has arrived, so that what stands in its middle does not drop on landing.
 const y=Math.max(0,app.scrollTop-stick());e.style.top=y+'px';e.style.minHeight=Math.max(0,app.getBoundingClientRect().bottom-box().getBoundingClientRect().top-y-parseFloat(getComputedStyle(root).paddingBottom))+'px';e.style.left=n>0?'calc(100% + 36px)':'calc(-100% - 36px)';box().append(e);sw.side=e},
put0=x=>{sw.x=x;box().style.transform=x?'translateX('+x+'px)':''},
// Ends whatever is on its way: the new category takes the place of the old one, pictures and all. The page stays long enough for the chips to remain at its top.
land=()=>{const s=sw;if(!s)return;sw=null;s.an?.cancel();const e=box();if(!e)return;e.style.transform='';if(s.to){const y=stick(),at=app.scrollTop;e.replaceChildren(...s.side.childNodes);if(at>=y&&y){root.style.minHeight=app.clientHeight+y+'px';app.scrollTop=y}else root.style.minHeight=''}else s.side?.remove()},
settle=(to,v=0)=>{const e=box(),W=e.clientWidth+36,x0=sw.x,x1=to?(tabs().indexOf(to)>tabs().indexOf(V.cat)?-W:W):0;sw.to=to;if(to){V.cat=to;chips()}if(still||!e.animate||x0===x1)return land();const T=Math.max(170,Math.min(340,Math.abs(x1-x0)/Math.max(1,Math.abs(v))));
 sw.an=e.animate([{transform:'translateX('+x0+'px)'},{transform:'translateX('+x1+'px)'}],{duration:T,easing:'cubic-bezier(.22,.85,.3,1)',fill:'forwards'});const me=sw;sw.an.onfinish=()=>sw===me&&land()},
goto=to=>{if(sw)land();if(to===V.cat)return app.scrollTo({top:0,behavior:still?'auto':'smooth'});if(!box())return;sw={x:0};lay(to);settle(to)};
root.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button||!e.target.closest('.jl')||e.target.closest('.jc')||!box())return;if(sw)land();sw={x:0,px:e.clientX,py:e.clientY,t:performance.now(),go:false,l:[[performance.now(),e.clientX]]}});
document.addEventListener('pointermove',e=>{const s=sw;if(!s||s.px===undefined||s.an||!e.isPrimary)return;const d=e.clientX-s.px;
 if(!s.go){if(Math.abs(e.clientY-s.py)>10&&Math.abs(d)<=Math.abs(e.clientY-s.py))return sw=null;if(Math.abs(d)<9)return;s.go=true;s.px=e.clientX;root.classList.add('jgo');return}
 const now=performance.now();s.l.push([now,e.clientX]);while(s.l.length>2&&now-s.l[0][0]>90)s.l.shift();const to=d?tabs()[tabs().indexOf(V.cat)+(d<0?1:-1)]:'';lay(to);put0(to?Math.max(-box().clientWidth-36,Math.min(box().clientWidth+36,d)):d*.25)});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{const s=sw;if(!s||s.px===undefined||s.an||!e.isPrimary)return;root.classList.remove('jgo');if(!s.go)return void(sw=null);ate=performance.now();
 const p=s.l[0],q=s.l.at(-1),v=ate-q[0]>80||q[0]===p[0]?0:(q[1]-p[1])/(q[0]-p[0]),to=s.side?.dataset.v,yes=t==='pointerup'&&to&&(v*s.x>0&&Math.abs(v)>.3&&Math.abs(s.x)>16||Math.abs(s.x)>box().clientWidth*.3&&v*s.x>=0);settle(yes?to:'',v)});
root.addEventListener('click',e=>{if(performance.now()-ate<80){e.stopPropagation();e.preventDefault()}},true);root.addEventListener('dragstart',e=>e.preventDefault());
const draw=()=>{root.style.minHeight='';root.innerHTML=head()+'<div class="jl" style="flex:1;display:flex;flex-direction:column"></div>';list()},find=id=>J.items.find(c=>c.id===id),up=()=>app.scrollTo({top:0,behavior:'auto'});

// ---------- One post, opened
let open=null,play=false;
const detail=(c,calm)=>{
 open=c.id;play=false;const u=c.url&&link(c.url),e=insta(u)||c.real&&insta(link(c.real)),set=(c.set||[]).filter(p=>!e||!p.og),n=set.length;
 sheet('<h2 id="palt" class="jwho">'+dot(c.by)+esc(name(c.by))+'<small>'+esc([label(c.d),c.cat].filter(Boolean).join(', '))+'</small></h2>'+
 (n?'<div class="jsl" style="--r:'+Math.min(1.91,Math.max(.8,set[0].r||1))+'"><div class="jrail'+(c.ex?' cv':'')+'">'+set.map((p,i)=>'<img src="'+src(p)+'" alt="사진 '+(i+1)+'" decoding="sync" draggable="false">').join('')+'</div>'+(n>1?'<button data-do="jturn" data-v="-1" aria-label="앞 사진" hidden>'+icon('ChevronLeft',22)+'</button><button data-do="jturn" data-v="1" aria-label="다음 사진">'+icon('ChevronRight',22)+'</button><div aria-hidden="true">'+set.map((_,i)=>'<u'+(i?'':' class="on"')+'></u>').join('')+'</div>':'')+'</div>':'')+
 (e?'<div class="jig em" style="--r:'+'.8'+'"><iframe src="'+esc(e)+'" title="인스타그램 게시물" scrolling="no" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>':c.reel?'<div class="jig"><header><img src="img/'+c.reel+'.webp" alt=""><div>'+esc(c.from)+'<small>인스타그램 릴스</small></div></header><button data-do="jopen" aria-label="릴스 보기"><img src="img/'+c.reel+'.webp" alt=""><svg width="54" height="54" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/></svg></button></div>':'')+
 (p=>p?p.past&&!p.rec?'<div class="jpl old">'+icon('CalendarDays',20)+'<span>'+p.t+'</span><small>지난 약속</small></div>':'<button class="jpl" data-do="goplan" data-d="'+(p.past?p.rec.d:p.d)+'">'+icon(p.past?'Image':'CalendarDays',20)+'<span>'+(p.past?p.rec.t+'의 기록 보기':p.t+(p.h?' '+p.h:'')+' 약속')+'</span>'+(p.past?'':'<small>'+p.dd+'</small>')+icon('ChevronRight',18)+'</button>':free9(c)?'<button class="jpl" data-do="jdate" data-id="'+c.id+'">'+icon('CalendarPlus',20)+'<span>약속 잡기</span>'+icon('ChevronRight',18)+'</button>':'')(a.plan?.(c.id))+(c.title?'<div class="jbig">'+esc(c.title)+'</div>':'')+(c.memo?'<p class="jmemo">'+esc(c.memo)+'</p>':'')+
 (web(c)?'<div class="jlk go"><i>'+(sign(c)||clip(19))+'</i><span>'+esc(web(c))+'</span><button class="pl9" data-do="jopen">열기</button></div>':'')+
 (c.by===mine()?'<button class="ok pri" data-do="jedit">수정하기</button>'+'<button class="del" data-do="jask">지우기</button>'+'':''),calm);
};
document.addEventListener('scroll',e=>{const r=e.target;if(!r.classList?.contains('jrail')||r.closest('#pal2'))return;const i=Math.round(r.scrollLeft/r.clientWidth),n=r.children.length;r.parentNode.querySelectorAll('u').forEach((u,k)=>u.classList.toggle('on',k===i));r.parentNode.querySelectorAll('button').forEach(b=>b.hidden=b.dataset.v==='1'?i>=n-1:i<=0)},true);

// The frame of a post says how tall it is; what lies above and below the picture always is the same, so the rest is the picture.
addEventListener('message',e=>{if(e.origin!=='https://www.instagram.com')return;const f=[...document.querySelectorAll('.jig.em iframe,.jge iframe')].find(f=>f.contentWindow===e.source);if(!f)return;let d=e.data;try{if(typeof d==='string')d=JSON.parse(d)}catch{return}
 const h=+d?.details?.height,w=f.clientWidth,r=w/(h-210);if(d?.type==='MEASURE'&&h>260&&f.parentNode.classList.contains('jge')){const q=Math.min(1.91,Math.max(.5,r)),b=f.parentNode;b.style.setProperty('--z',Math.max(1,q));b.style.setProperty('--o',(q<1?(1/q-1)/2:0).toFixed(3));b.classList.add('on');return}if(d?.type==='MEASURE'&&h>260&&r>.84)f.parentNode.style.setProperty('--r',Math.min(1.91,r).toFixed(3))});

// ---------- Adding and changing
// F holds the sheet for adding, `cur` whatever is being written about: the memo, one of the photos, or a post being changed.
let F=null,cur=null,nope='',begged=false;const TABS=[['link','링크'],['photo','사진'],['note','메모']];const CLIP=!!(navigator.clipboard?.read||navigator.clipboard?.readText);
const blank=()=>({url:'',title:'',memo:'',cat:'',set:[]}),has=x=>!!(x.title.trim()||x.memo.trim()),busy=x=>x.step==='ai'||x.step==='type',
used=()=>{const m=today().slice(0,7);if(J.ai.m!==m)J.ai={m,n:0};return J.ai.n},left=()=>Math.max(0,FREE-used()),
// A photo with a title of its own is finished: a memo left empty may be meant so. One with only a memo still gets a title, and keeps its memo.
bare=()=>F.shots.filter(x=>!busy(x)&&!x.done&&!x.title.trim()),can=()=>bare().slice(0,F.trial?1:left()),
need=()=>bare().length,
quota=()=>F?.trial?'체험이라 무료 횟수는 그대로예요':left()?'AI로 채우기 <b>'+left()+'</b>번 남음':'AI로 채우기는 '+(+today().slice(5,7)%12+1)+'월 1일에 다시 채워져요',
off=(d,n)=>'<button class="jo" data-do="jdrop" data-id="'+d+'" aria-label="이 사진 빼기"><i>'+icon('X',n)+'</i></button>',
linkbox=x=>x.url?'<div class="jlk"><i>'+(sign({url:x.url.includes('://')?x.url:'https://'+x.url})||clip(19))+'</i><span>'+esc(x.url.replace(/^https?:\/\/(www\.)?/i,''))+'</span><button data-do="jurlx" aria-label="링크 빼기">'+icon('X',19)+'</button></div>':'<div class="jrow"><label class="in9"><input data-jf="url" type="url" inputmode="url" autocomplete="off" enterkeyhint="done" aria-label="링크" placeholder="링크 붙여넣기">'+(F?'':'<small>선택</small>')+'</label>'+(CLIP&&!F?'<button data-do="jpaste">붙여넣기</button>':'')+'</div>',
words=x=>'<label class="in9"><input data-jf="title" type="text" maxlength="120" autocomplete="off" enterkeyhint="done" aria-label="제목" placeholder="'+(x.og&&!x.title&&!gram(x.url)?'제목 가져오는 중':'제목')+'" value="'+esc(x.title)+'"><small></small></label><label class="in9 jm"><textarea data-jf="memo" rows="1" maxlength="1000" aria-label="메모" placeholder="'+(x.photo?'메모':'기억해 두고 싶은 내용')+'">'+esc(x.memo)+'</textarea><small></small></label>',
picname=x=>'사진'+(x.photo||x.set.length||x.ogi?'':'<em>선택</em>'),minis=x=>x.set.map((p,i)=>'<span><img src="'+(p.src||src(p))+'" alt="">'+(x.photo&&x.set.length<2?'':off(i,10))+'</span>').join('')+(x.ogi?'<span class="jgp" role="img" aria-label="사진 가져오는 중"></span>':'')+(x.set.length<MOST.note?'<button class="pl9" data-do="jpick">고르기</button>':''),
// Only the row of pictures is drawn anew, so that nobody loses the line they are writing.
repic=x=>{const e=cur===x&&!x.src&&pal.querySelector('.jfix .jp');if(e){e.innerHTML=minis(x);e.previousElementSibling.innerHTML=picname(x);marks()}},
rest=(x,fix)=>'<div class="gr"><div class="rw"><span>'+picname(x)+'</span><div class="jp">'+(fix?'<span><img src="'+x.src+'" alt=""></span>':minis(x))+'</div></div><div class="rw"><span>카테고리'+(x.cat||isNote(x)?'':'<em>선택</em>')+'</span>'+(isNote(x)?'<em class="nt9">'+NOTE+'</em></div></div>':'</div><div class="opt9 jcat">'+CATS.filter(n=>n!==NOTE).map(n=>'<button data-do="jcatp" data-v="'+n+'" aria-pressed="'+(x.cat===n)+'">'+n+'</button>').join('')+'</div></div>'),
grow=()=>pal.querySelectorAll('.jm textarea').forEach(t=>{t.style.height='0';t.style.height=Math.max(74,t.scrollHeight)+'px'}),
ready=()=>cur&&!!(cur.photo||cur.url||cur.typed&&link(cur.typed)||!(F&&cur===F.link)&&(has(cur)||cur.set.length)),
// Nothing but the photo itself is asked for: words can wait.
marks=()=>{if(!cur)return;if(CLIP&&F&&cur===F.link&&!cur.url&&!cur.typed===!pal.querySelector('.sf [data-do=jpaste]'))foot();pal.querySelectorAll('.in9:has([data-jf=title],[data-jf=memo]) small').forEach(s=>{s.textContent='선택'});pal.querySelector('.sf .ok[data-do=jsave],.sf .ok[data-do=jupd]')?.classList.toggle('wait',!ready())},
said=x=>{const b=(w,h)=>'<i style="width:'+w+'%;height:'+h+'px"></i>',z=busy(x);return'<span>'+(x.title.trim()?'<span>'+esc(x.title)+'</span>':z?b(62,16):'<span class="q n">제목 입력</span>')+(can().includes(x)?'<em>AI 채우기 가능</em>':'')+'</span><span>'+(x.cat?esc(x.cat):z?b(26,12):'<span class="q">카테고리 선택</span>')+'</span><span>'+(x.memo.trim()?'<span>'+esc(x.memo.replace(/\s*\n\s*/g,' '))+'</span>':z?b(80,13):'<span class="q n">메모 입력</span>')+'</span>'},
foot=()=>{
 const f=pal.querySelector('.sf'),n=F.shots.length,k=F.tab==='photo'?can().length:0,z=F.shots.some(busy);
 if(F.tab==='photo'&&!n)f.innerHTML='<button class="ok pri" data-do="jpick">사진 추가</button>';
 else if(F.tab==='photo')f.innerHTML=(k&&!z?'<button class="del mint" data-do="jai">'+icon('Sparkle',19)+'AI로 '+(k>1?k+'장 ':'')+'채우기</button>':!z&&!left()&&need()?'<button class="del mint" data-do="jplan">'+icon('Sparkle',19)+'구독하고 더 쓰기</button>':'')+'<button class="ok pri" data-do="jsave"'+(z?' disabled':'')+'>'+(n>1?n+'장 ':'')+'담기</button>';
 else f.innerHTML=CLIP&&F.tab==='link'&&!F.link.url&&!F.link.typed?'<button class="ok pri" data-do="jpaste">복사한 링크 붙여넣기</button>':'<button class="ok pri" data-do="jsave">담기</button>';
 if(F.trial)OB.trial?.(!n?'pick':z?'busy':k?'ai':'done')
},
// The link that lies copied is shown itself, where the browser lets a page look.
lead=()=>'<div class="je">'+(F.copied&&F.copied!==nope?'<div class="jcp"><i>'+(sign({url:F.copied})||clip(19))+'</i><span>'+esc(F.copied.replace(/^https?:\/\/(www\.)?/i,''))+'</span></div><b>복사한 링크가 있어요</b>':icon('Link',44)+'<b>어떤 링크를 담아볼까요?</b><p>릴스, 유튜브, 지도 다 좋아요.</p>')+'</div>',
offer=()=>{pal.querySelector('.jb')?.remove();if(F.tab==='link'){const e=!F.link.url&&pal.querySelector('.sb>.je');if(e)e.outerHTML=lead();return}if(F.copied&&F.copied!==nope&&(F.tab==='photo'?!F.shots.length:!F[F.tab].url))pal.querySelector('.sf').insertAdjacentHTML('beforebegin','<div class="jb"><div><span>복사한 링크를 붙여넣을까요?</span><button data-do="jpaste">붙여넣기</button><button data-do="jnope" aria-label="붙여넣지 않기">'+icon('X',18)+'</button></div></div>')},
paint=()=>{
 const b=pal.querySelector('.sb');cur=F.tab==='photo'?null:F[F.tab];
 // A link comes first; what can be said of it opens below once it is there.
 b.innerHTML=F.tab==='link'&&!cur.url?linkbox(cur)+lead():cur?(F.tab==='link'?linkbox(cur):'')+words(cur)+rest(cur):!F.shots.length?'<div class="je">'+icon('Image',46)+'<b>어떤 사진을 담아볼까요?</b><p>맛집, 전시, 예매 캡처 다 좋아요.'+(F.trial?'':'\n한 번에 '+MOST.photo+'장까지 고를 수 있어요.')+'</p></div>'
 :'<div class="jz"><span><b>'+F.shots.length+'</b>장</span><span>'+quota()+'</span></div>'+F.shots.map(x=>'<div class="jx" data-id="'+x.id+'"><button data-do="jone" data-id="'+x.id+'"><span class="ja">'+said(x)+'</span><img src="'+x.src+'" alt="" decoding="sync"></button>'+off(x.id,12)+'</div>').join('')+(F.trial?'':F.shots.length<MOST.photo?'<button class="ju" data-do="jpick">'+icon('Plus',19)+'사진 추가</button>':'<button class="ju" disabled>'+MOST.photo+'장을 다 채웠어요</button>');
 foot();offer();marks();grow()
},
// While AI writes, only the words of its rows change.
touch=()=>{if(!F||F.tab!=='photo'||!pal.querySelector('.jtabs'))return;pal.querySelectorAll('.jx').forEach(e=>{const x=F.shots.find(x=>x.id===e.dataset.id);if(x){e.querySelector('.ja').innerHTML=said(x);e.firstChild.disabled=busy(x)}});const l=pal.querySelector('.jz>:last-child');if(l)l.innerHTML=quota();foot()},
adder=calm=>{sheet('<h2 id="palt">주섬주섬에 담기</h2><p></p><button class="ok pri">담기</button>',calm);const i=TABS.findIndex(t=>t[0]===F.tab);pal.querySelector('.sb').classList.add('jfix');pal.querySelector('.sh').insertAdjacentHTML('afterend','<div class="sg9 jtabs" role="radiogroup" aria-label="무엇을 담을까요?" style="--n:3;--i:'+i+'"><i></i>'+TABS.map(([v,t],k)=>'<button role="radio" data-do="jtab" data-v="'+v+'" aria-checked="'+(k===i)+'">'+t+'</button>').join('')+'</div>');if(F.trial)pal.querySelector('.jtabs').hidden=true;paint()},
// The phone's own album. It belongs to the page, so the sheet may be drawn again while it is open.
album=()=>{const f=document.createElement('input');f.type='file';f.accept='image/*';f.multiple=!(F?.trial&&!cur);f.hidden=true;f.onchange=async()=>{const all=[...f.files];f.remove();if(!all.length)return;const at=cur,note=at?.set,room=note?MOST.note-at.set.length:F.trial?1:MOST.photo-F.shots.length,l=all.slice(0,room);let bad=0;const got=[];
  for(const x of l){const u=URL.createObjectURL(x);try{const m=new Image();await new Promise((ok,no)=>{m.onload=ok;m.onerror=no;m.src=u});const[s,r]=shrink(m,m.naturalWidth,m.naturalHeight,false);got.push({src:s,r})}catch{bad++}URL.revokeObjectURL(u)}
  if(!pal.open||!pal.querySelector('.jfix'))return;if(note){if(cur===at){at.set.push(...got);again()}}else if(F&&pal.querySelector('.jtabs')){F.shots.push(...got.map(p=>({...p,id:uid(),photo:true,title:'',memo:'',cat:'',step:''})));paint()}
  if(bad)tell9('열 수 없는 사진이 있어요');else if(all.length>room)tell9((note?MOST.note:MOST.photo)+'장까지 담을 수 있어서 앞에서부터 '+room+'장만 넣었어요')};document.body.append(f);f.click()},
// Changing a post and writing about one chosen photo share a form: title, memo, the picture small, category.
form=(x,fix,calm)=>{cur=x;sheet('<h2 id="palt">수정하기</h2>'+words(x)+(x.kind==='link'?linkbox(x):'')+rest(x,fix)+'<button class="ok pri" data-do="'+(fix?'jdone':'jupd')+'">'+(fix?'완료':'저장')+'</button>',calm);pal.querySelector('.sb').classList.add('jfix');marks();grow()},
again=()=>{if(F&&cur&&cur===F[F.tab])paint();else if(cur)form(cur,false,true)},
put=async()=>{
 const photo=F.tab==='photo',now=Date.now(),rows=photo?F.shots:[F[F.tab]],made=[];
 try{for(const[i,x]of rows.entries()){const set=await store(photo?[{src:x.src,r:x.r}]:x.set);made.push({id:uid(),by:mine(),d:today(),t:now-i,kind:photo?'photo':x.url?'link':set.length?'photo':'memo',cat:x===F.note?NOTE:x.cat,title:x.title.trim(),memo:x.memo.trim(),...(x.url?{url:x.url}:{}),...(x.url&&x.real?{real:x.real}:{}),...(set.length?{set}:{})})}}catch{return tell9('사진을 저장하지 못했어요. 다시 눌러주세요')}
 J.items.unshift(...made);if(!save()){J.items.splice(0,made.length);return tell9('저장하지 못했어요. 다시 눌러주세요')}
 Object.assign(V,{cat:'전체',who:'전체',type:'전체',order:'최신순',find:false,q:''});fresh=made[0].id;setTimeout(()=>fresh='',600);draw();up();if(!photo)F[F.tab].saved=made[0].id;
 F=cur=null;nodraft();pal.close();if(!OB.kept?.())toast('담았어요')
},
// This demo has no AI behind it, so what it writes says plainly that it is an example, and the category is always the first one. What was chosen by hand stays.
fill=async()=>{
 const l=can();if(!l.length||F.shots.some(busy))return;const me=F;used();if(!F.trial)J.ai.n+=l.length;save();for(const x of l)x.step='ai';touch();await wait(still?0:1300);
 const T='제목 예시',M='AI가 사진을 보고 쓴 메모가 여기에 들어가요',C=CATS[0],cat=l.map(x=>x.cat?0:1),title=l.map(x=>x.title.trim()?0:1),memo=l.map(x=>x.memo.trim()?0:1);
 for(let i=1;i<=T.length+M.length&&!still;i++){if(F!==me)return;l.forEach((x,k)=>{x.step='type';if(title[k])x.title=T.slice(0,i);if(cat[k]&&i>T.length)x.cat=C;if(memo[k])x.memo=M.slice(0,Math.max(0,i-T.length))});touch();await wait(30)}
 l.forEach((x,k)=>{x.step='';x.done=true;if(title[k])x.title=T;if(cat[k])x.cat=C;if(memo[k])x.memo=M});if(F===me)touch()
};
document.addEventListener('input',e=>{const t=e.target;if(t.id==='jq'){V.q=t.value;t.nextElementSibling.hidden=!t.value;return list()}const f=t.dataset?.jf;if(!f||!cur)return;if(f==='url'){const jump=t.value.length-(cur.typed||'').length;cur.typed=t.value;
  // A keyboard may put in all that was copied at once, without calling it pasting.
  if(jump>9&&/https?:\/\/\S+/i.test(t.value)&&pick(t.value))return void setUrl(t.value);return marks()}cur[f]=t.value;if(f==='memo')grow();marks()});
// Pressing the button leaves the keyboard as it is: were it to slide away, the phone would take back its question before it can be answered.
pal.addEventListener('mousedown',e=>{if(e.target.closest?.('[data-do=jpaste]'))e.preventDefault()});
// Where a place is begins with the name of a province or a great city. It parts a name and an address that have run together.
const WHERE=/^(.+?)\s*((?:서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충북|충남|충청|전북|전남|전라|경북|경남|경상|제주)[가-힣]{0,6}\s+[가-힣\d]+(?:시|군|구|읍|면|동|로|길)(?:\s|$).*)$/,
// The short address of a map holds no Korean, so whatever Korean follows it is not part of it.
SHORT=/^(https?:\/\/(?:naver\.me|kko\.to|kko\.kakao\.com|maps\.app\.goo\.gl|goo\.gl\/maps)\/[\w\-./?=&%]+)/i,
pick=t=>{let m=t.match(/https?:\/\/\S+/i)?.[0];m=m?.match(SHORT)?.[1]||m;return m?link(m):/\s/.test(t.trim())?null:link(t)},// What a map or a shop writes around the address it shares. A map gives the name of the place and then where it is; those are better than anything its page says.
MAPS=/(^|\.)(naver\.me|map\.naver\.com|place\.naver\.com|kko\.to|kko\.kakao\.com|map\.kakao\.com|maps\.app\.goo\.gl|goo\.gl|maps\.google\.[a-z.]+)$/i,TAG=/^\[\s*(네이버\s*지도|네이버\s*플레이스|카카오\s*맵|카카오\s*지도|naver\s*map|kakao\s*map)\s*\]\s*/i,
around=(t,u)=>{const l=t.replace(/https?:\/\/\S+/gi,m=>'\n'+(SHORT.test(m)?m.replace(SHORT,''):'')).split(/[\r\n]+/).map(s=>s.trim()).filter(Boolean),map=l.some(s=>TAG.test(s))||MAPS.test(u.hostname),w=l.map(s=>s.replace(TAG,'').replace(/대한민국\s*(?=(?:서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충|전|경|제주))/,' ').trim()).filter(s=>s&&!/^\[[^\]]*\]$/.test(s)),two=map&&w.length===1&&w[0].match(WHERE);if(two)w.splice(0,1,two[1],two[2]);return{map,first:(w[0]||'').slice(0,120),rest:w.slice(1).join('\n').slice(0,1000)}},
setUrl=(t,loud)=>{const u=pick(t);if(!u){if(loud)tell9('복사한 링크가 없어요');return false}
 // A link put among the words of a memo takes them along to its own place.
 if(F&&cur===F.note){if(!F.link.url&&!has(F.link)&&!F.link.set.length){F.link=cur;F.note=blank()}pal.querySelector('.jtabs [data-v=link]').click()}
 const first=F&&cur===F.link&&!cur.url;cur.url=u.href;delete cur.typed;nope=u.href;
 const w=around(t,u);cur.words=/https?:/i.test(t)?w.first:'';if(w.map&&cur.words){if(!cur.title.trim())cur.title=cur.ogt=w.first;if(!cur.memo.trim()&&w.rest)cur.memo=cur.ogm=w.rest}delete cur.real;
 // An Instagram post shows itself in its own frame, so neither its words nor its picture are taken. Only a shared link is asked where it leads.
 if(!gram(u.href)){grab(cur);if(!cur.set.length)grabPic(cur)}else if(!insta(u))grab(cur);else{cur.og=cur.ogi=false;if(cur.words&&!cur.title.trim())cur.title=cur.ogt=cur.words}again();if(first&&!still)[...pal.querySelector('.sb').children].slice(1).forEach((e,i)=>e.animate?.([{opacity:0,transform:'translateY(-10px)'},{opacity:1,transform:'none'}],{duration:320,delay:60+i*70,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'}));return true},
// A copied address may lie there as an address and not as words, so both are looked for.
copied=async()=>{const c=navigator.clipboard,at=performance.now();let said='',u='';
 // The words and the address may have been copied as two things, so all of them are read.
 if(c.read)try{for(const i of await c.read())for(const k of['text/plain','text/uri-list'])if(i.types.includes(k))try{const t=(await(await i.getType(k)).text()).trim();if(k==='text/uri-list')u||=pick(t)?t:'';else if(t&&!said.includes(t))said+=(said?'\n':'')+t}catch{}}catch(e){if(!c.readText||performance.now()-at>150)throw e}
 if(!said&&!u&&c.readText)said=(await c.readText()).trim();return u&&!pick(said)?said+(said?'\n':'')+u:said},
// Only a browser that already lets the page look says whether a link was copied. Elsewhere nothing is asked.
// Pressing plus may put the browser's own question, once each time the app is opened; after a yes, every copied link is offered by itself.
peek=async ask=>{const me=F;if(APPLE)return;try{const s0=(await navigator.permissions.query({name:'clipboard-read'})).state;if(s0!=='granted'){if(s0!=='prompt'||!ask||begged||!OB.free?.())return;begged=true}const s=await copied(),u=pick(s);if(u&&F===me&&pal.querySelector('.jtabs')){F.copied=u.href;F.said=s;offer()}}catch{}},
// The page's own picture, made small and kept like any other photo.
grabPic=async x=>{const url=x.url;x.ogi=true;let got=null;try{const a=await fetch('api/og',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url,want:'image'}),signal:AbortSignal.timeout?.(10000)});
  if(a.status===200&&/^image\//.test(a.headers.get('content-type')||'')){const u=URL.createObjectURL(await a.blob());try{const m=new Image();await new Promise((ok,no)=>{m.onload=ok;m.onerror=no;m.src=u});if(m.naturalWidth>=120&&m.naturalHeight>=80){const[s,r]=shrink(m,m.naturalWidth,m.naturalHeight,false);got={src:s,r,og:1}}}finally{URL.revokeObjectURL(u)}}}catch{}
 if(x.url!==url)return;x.ogi=false;if(x.saved){const c=find(x.saved);if(got&&c&&!c.set)try{c.set=await store([got]);save();list()}catch{}return}if(got&&x.set.length<MOST.note)x.set.push(got);repic(x)},
// The page's own title, asked of our small helper. What was written by hand in the meantime stays.
grab=async x=>{const url=x.url;x.og=true;let t='',note='';try{const a=await fetch('api/og',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url}),signal:AbortSignal.timeout?.(8000)});if(a.ok){const d=await a.json();t=String(d.title||'');note=String(d.note||'').slice(0,200);if(x.url===url&&insta(link(String(d.link||''))))x.real=d.link}}catch{}
 if(x.url!==url)return;x.og=false;t||=x.words||'';const free=t&&!x.title.trim();if(free)x.title=x.ogt=t.slice(0,120);const more=note&&!x.memo.trim();if(more)x.memo=x.ogm=note;if(x.saved){const c=find(x.saved);if(c){if(x.real)c.real=x.real;if(free&&!c.title)c.title=x.title;if(more&&!c.memo)c.memo=note;save();list()}return}
 const i=cur===x&&pal.querySelector('.jfix [data-jf=title]');if(i){i.placeholder=t||x.title?'제목':MAPS.test(link(x.url)?.hostname||'')?'장소 이름을 적어주세요':'제목을 적어주세요';if(free)i.value=x.title;const m=pal.querySelector('.jfix [data-jf=memo]');if(more&&m){m.value=x.memo;grow()}marks()}};
// Whatever is being written is not lost by a stray tap: leaving is asked about. `was` is the post as it stood before it was changed.
let was='';const plain=x=>JSON.stringify([x.url||'',x.title.trim(),x.memo.trim(),x.cat||'',(x.set||[]).filter(p=>!p.og).length]),DRAFT='isle.draft.v1',nodraft=()=>{try{localStorage.removeItem(DRAFT)}catch{}},
some=x=>!!(x.url||x.typed||x.title.trim()||x.memo.trim()||x.set.length),
dirty=()=>pal.querySelector('.jtabs')?!!F&&!F.going&&(F.shots.length>0||some(F.link)||some(F.note)):!!pal.querySelector('.jfix')&&!!pal.querySelector('[data-do=jupd]')&&!!cur&&!!was&&plain(cur)!==was,
shut0=pal.close;
pal.close=()=>{const why=pal.open&&!pal.out&&(dirty()?'쓰던 내용이 있어요':pal.lose());if(!why)return shut0();
 document.activeElement?.blur?.();pal.ask(()=>sheet('<h2 id="palt">'+why+'</h2><p style="margin-top:6px">지금 닫으면 저장되지 않아요.</p><button class="ok pri" data-do="shutpal">계속 쓰기</button><button class="del" data-do="jleave">저장 안 하고 닫기</button>'))};
// The phone may let go of the page while someone is away to copy a link. The words are kept until then, and wait behind the plus button.
document.addEventListener('visibilitychange',()=>{if(!document.hidden||!F||F.trial||!pal.open)return;const w=x=>({url:x.url,typed:x.typed||'',title:x.title,memo:x.memo,cat:x.cat});if(some(F.link)||some(F.note))try{localStorage.setItem(DRAFT,JSON.stringify({at:Date.now(),tab:F.tab==='photo'?'link':F.tab,link:w(F.link),note:w(F.note)}))}catch{}});
const back0=()=>{let d=null;try{d=JSON.parse(localStorage.getItem(DRAFT))}catch{}nodraft();if(!d||Date.now()-d.at>864e5)return false;F.tab=d.tab;for(const k of['link','note'])Object.assign(F[k],d[k]);return some(F.link)||some(F.note)};
const take=t=>{F={tab:pick(t)?'link':'note',shots:[],link:blank(),note:blank()};adder();if(!setUrl(t)){cur.memo=t.slice(0,1000);paint()}},
// An iPhone tells nothing of what was copied before its own small `Paste` is pressed, so nothing is asked there until someone presses our button.
APPLE=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,
// Elsewhere, once the page may look, a link just copied is offered in the bundle, on opening it or coming back to it. Each link only once.
CLIPPED='isle.clip.v1',phone=root.closest('#phone'),here=()=>$('#nav [aria-current=page]')?.dataset.t,
nudge=async()=>{
 const free=()=>!phone.querySelector('.clp9')&&!document.querySelector('dialog[open]')&&OB.free?.()&&phone.classList.contains('in')&&here()==='jus'&&!phone.querySelector('#shot.on');if(!CLIP||APPLE||!free())return;
 try{if((await navigator.permissions.query({name:'clipboard-read'})).state!=='granted')return;const s=await copied(),u=/https?:/i.test(s)&&pick(s);if(!u||!free()||u.href===nope||u.href===localStorage.getItem(CLIPPED)||J.items.some(c=>c.url===u.href))return;localStorage.setItem(CLIPPED,u.href);
  const e=document.createElement('div');e.className='clp9';e.setAttribute('role','status');e.innerHTML='<i>'+(sign({url:u.href})||clip(21))+'</i><span><b>복사한 링크를 담을까요?</b><small>'+esc(u.href.replace(/^https?:\/\/(www\.)?/i,''))+'</small></span><button class="y">담기</button><button aria-label="닫기">'+icon('X',19)+'</button>';phone.append(e);
  let off=false;const go=()=>{if(off)return;off=true;clearTimeout(t);document.removeEventListener('click',by,true);if(still||!e.animate)return e.remove();e.animate([{transform:'none',opacity:1},{transform:'translateY(24px)',opacity:0}],{duration:200,easing:'ease-in',fill:'forwards'}).onfinish=()=>e.remove()},by=x=>{if(!e.contains(x.target))go()},t=setTimeout(go,9000);
  setTimeout(()=>off||document.addEventListener('click',by,true));if(!still)e.animate?.([{transform:'translateY(90px)',opacity:0},{transform:'none',opacity:1}],{duration:460,easing:'cubic-bezier(.2,1.15,.35,1)'});
  e.addEventListener('click',x=>{const b=x.target.closest('button');if(!b)return;go();if(!b.classList.contains('y'))return;setTimeout(()=>take(s),60)})}catch{}};
// Someone may go and copy, and come back.
addEventListener('focus',()=>{if(F&&pal.open){if(F.tab==='link'&&!F.link.url)peek()}else setTimeout(nudge,350)});setTimeout(()=>document.hasFocus()&&nudge(),1800);
document.addEventListener('change',e=>{if(e.target.dataset?.jf==='url'&&cur&&e.target.value.trim())setTimeout(()=>{if(cur&&!cur.url&&cur.typed)setUrl(cur.typed)})});
// A field of one line would run the lines of a shared text together, so the text is taken as it was copied.
document.addEventListener('paste',e=>{const f=e.target.dataset?.jf,t=e.clipboardData?.getData('text/plain')||'';if(!f||!cur)return;
 // A shared text put into an empty memo or title finds its places as well.
 if(f!=='url'){if(cur.url||cur.photo||e.target.value.trim()||!/https?:\/\//i.test(t)||!pick(t))return;e.preventDefault();const w=around(t,pick(t));if(f==='memo'&&!w.map)cur.memo=[w.first,w.rest].filter(Boolean).join('\n');return void setUrl(t)}
 if(pick(t)){e.preventDefault();setUrl(t)}else setTimeout(()=>{if(cur?.typed)setUrl(cur.typed)})});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&(e.target.id==='jq'||e.target.matches?.('input[data-jf]'))){e.preventDefault();e.target.blur()}else if(e.key==='Escape'&&V.find&&!pal.open)acts.junfind()});

Object.assign(acts,{
 jlook(b){if(J.look===b.dataset.v)return;J.look=b.dataset.v;save();b.parentNode.style.setProperty('--i',J.look==='grid'?0:1);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',x===b));list()},
 jfind(){V.find=true;V.q='';V.cat='전체';draw();up();$('#jq').focus()},junfind(){V.find=false;V.q='';V.cat='전체';draw()},jwipe(){V.q='';draw();$('#jq').focus()},jword(b){V.q=b.dataset.v;draw()},jcat(b){goto(b.dataset.v)},
 jfilter(){sheet('<h2 id="palt">보기 설정</h2><div class="rows">'+SETS().map(([k,t,l])=>'<div class="sky9"><span>'+t+'</span><div class="sg9" role="radiogroup" aria-label="'+t+'" style="--n:'+l.length+';--i:'+Math.max(0,l.indexOf(V[k]))+'"><i></i>'+l.map(n=>'<button type="button" role="radio" data-do="jset" data-k="'+k+'" data-v="'+esc(n)+'" aria-checked="'+(V[k]===n)+'">'+esc(n)+'</button>').join('')+'</div></div>').join('')+'</div><button class="ok pri" data-do="shutpal">'+shown().length+'개 보기</button><button class="del" data-do="jreset">처음대로</button>')},
 jset(b){V[b.dataset.k]=b.dataset.v;const l=[...b.parentNode.querySelectorAll('button')];b.parentNode.style.setProperty('--i',l.indexOf(b));l.forEach(x=>x.setAttribute('aria-checked',x===b));pal.querySelector('.sf .ok').textContent=shown().length+'개 보기';draw()},
 junset(){Object.assign(V,{who:'전체',type:'전체'});draw()},
 jreset(){Object.assign(V,{who:'전체',type:'전체',order:'최신순'});pal.querySelectorAll('.sky9 .sg9').forEach(g=>g.querySelector('button').click())},
 jsee(b){const c=find(b.dataset.id);if(c)detail(c)},jturn(b){const r=b.parentNode.querySelector('.jrail');r.scrollBy({left:+b.dataset.v*r.clientWidth,behavior:still?'auto':'smooth'})},
 jdate(b){const c=find(b.dataset.id);if(!c)return;const f=()=>a.date9(c);pal.open?pal.over(f):f()},
 jopen(){const c=find(open),u=c?.url&&link(c.url);if(!u)return tell9('예시 링크라서 열리지 않아요');window.open(u.href,'_blank','noopener')},
 jedit(){const c=find(open);if(c)pal.over(()=>{form({...blank(),...c,url:c.url||(c.web||''),set:[...c.set||[]],photo:c.kind==='photo'});was=plain(cur)})},
 jask(){pal.over(()=>sheet('<h2 id="palt">이 글을 지울까요?</h2><p style="margin-top:6px">'+esc(a.jo('과','와'))+' 함께 보던 화면에서도 사라져요.</p><button class="ok red" data-do="jdel">지우기</button><button class="del gray" data-do="shutpal">그대로 두기</button>'))},
 jdel(){J.items=J.items.filter(c=>c.id!==open);save();tidy();pal.away();list();toast('지웠어요')},
 async jupd(){const c=find(open),x=cur;if(!c||!x)return;if(!ready())return tell9('하나는 적어주세요');let set;try{set=await store(x.set)}catch{return tell9('사진을 저장하지 못했어요. 다시 눌러주세요')}
  if(x.typed&&!x.url)x.url=link(x.typed)?.href||'';const o={...c,title:x.title.trim(),memo:x.memo.trim(),cat:x.cat};if(set.length)o.set=set;else delete o.set;if(c.url||c.web){if(!x.url){delete o.url;delete o.web;delete o.reel;delete o.real;o.kind=set.length?'photo':'memo'}else if(x.url!==c.web&&x.url!==c.url){o.url=x.url;delete o.web;delete o.reel;delete o.real;if(x.real)o.real=x.real}}
  if(isNote(o)&&o.kind!=='link')o.cat=NOTE;
  J.items[J.items.indexOf(c)]=o;save();tidy();cur=null;pal.away();list();toast('수정했어요')},
 jleave(){F=cur=null;was='';nodraft();pal.away()},jadd(){F={tab:'link',shots:[],link:blank(),note:blank()};const b=back0();adder();peek(!b);if(b)tell9('쓰던 내용을 불러왔어요')},jtab(b){if(F.tab===b.dataset.v)return;F.tab=b.dataset.v;const l=[...b.parentNode.querySelectorAll('button')];b.parentNode.style.setProperty('--i',l.indexOf(b));l.forEach(x=>x.setAttribute('aria-checked',x===b));pal.querySelector('.sb').scrollTop=0;paint();
  // The album opens with the tab itself, the first time and while there is no photo yet. Whoever closes it has the button.
  if(F.tab==='photo'&&!F.shots.length&&!F.asked){F.asked=true;album()}},
 jpick:album,jdrop(b){if(cur){cur.set.splice(+b.dataset.id,1);return again()}F.shots=F.shots.filter(x=>x.id!==b.dataset.id);paint()},
 jone(b){const x=F.shots.find(x=>x.id===b.dataset.id);if(x&&!busy(x))pal.over(()=>form(x,true),()=>{adder(true);touch()})},jdone(){pal.close()},
 jcatp(b){if(!cur)return;const v=b.dataset.v;cur.cat=cur.cat===v?'':v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===cur.cat));const t=b.parentNode.previousElementSibling.querySelector('span');t.innerHTML='카테고리'+(cur.cat?'':'<em>선택</em>')},
 // What a subscription would bring. Nothing can be paid for in this demo, and its price is not settled.
 jplan(){pal.over(()=>{sheet('<h2 id="palt">AI로 더 채우기</h2><div class="gr jpl">'+[['Sparkle','한 달에 100번','무료는 한 달에 '+FREE+'번이에요'],['Heart','둘이 함께 써요','한 명만 구독해도 '+esc(a.jo('이','가'))+' 같이 쓸 수 있어요']].map(([i,t,s])=>'<div class="rw"><i>'+icon(i,20)+'</i><span>'+t+'<small>'+s+'</small></span></div>').join('')+'</div><div class="jpr"><span>월</span><b>0,000원</b></div><button class="ok pri" data-do="jpay">구독하기</button><button class="del gray" data-do="shutpal">다음에 하기</button>')},()=>{if(F){adder(true);touch()}})},
 jpay(){tell9('시안이라 결제는 되지 않아요')},jai9(){used();J.ai.n=FREE;save();tell9('AI로 채우기를 다 쓴 상태예요')},
 jai:fill,jai0(){used();J.ai.n=0;save();tell9('AI로 채우기를 다시 '+FREE+'번 쓸 수 있어요')},jurlx(){cur.url='';delete cur.real;cur.og=cur.ogi=false;cur.set=cur.set.filter(p=>!p.og);if(cur.ogt&&cur.title===cur.ogt)cur.title='';if(cur.ogm&&cur.memo===cur.ogm)cur.memo='';again()},jnope(){nope=F?.copied||'';pal.querySelector('.jb')?.remove()},
 async jpaste(b){
  const at=performance.now();let t=b.closest('.jb')||b.closest('.sf')&&F?.copied!==nope?F?.said||'':'';if(!t)try{t=await copied()}catch{
   if(!pal.open)return;const e=pal.querySelector('.jrow input');
   // Refused at once, this browser never lets a button do it. Refused later, the phone's own small question was not answered. Either way it is said.
   if(performance.now()-at<150){e?.focus();return tell9('이 브라우저는 버튼으로 못 붙여요. 링크 칸에 바로 붙여주세요')}return tell9('작게 뜨는 ‘붙여넣기’를 한 번 더 눌러야 들어가요')}
  if(!pal.open)return;t=t.trim();if(!t)return tell9('복사한 게 없어요');if(F&&!cur&&F.tab==='photo'){if(!pick(t))return tell9('복사한 링크가 없어요');pal.querySelector('.jtabs [data-v=link]').click()}
  if(!cur||setUrl(t))return;
  // Words without an address, such as where a place is, go to the memo.
  const m=F&&cur===F.link;if(m){pal.querySelector('.jtabs [data-v=note]').click()}cur.memo=(cur.memo.trim()?cur.memo.trimEnd()+'\n':'')+t.slice(0,1000);again();tell9(m?'링크가 없어서 메모로 옮겼어요':'링크가 없어서 메모 칸에 넣었어요')},
 jsave(){if(!F)return;if(F.tab==='photo'){if(!F.shots.length)return}else{const x=F[F.tab];if(x.typed&&!x.url)x.url=link(x.typed)?.href||'';if(!ready())return tell9(F.tab==='link'?'링크를 넣어주세요':'하나만 적어도 담을 수 있어요')}if(F.going)return;F.going=true;const f=F;put().finally(()=>f.going=false)}
});
draw();
return{draw,list:()=>list(),V,card:c=>card(c,null),get items(){return J.items},find,row:c=>row(c,null),sign:w=>sign({web:w}),
 // What another app handed over: a link takes its own place, plain words are a memo.
 take,nudge,
 // For a day ahead with nothing on it: one of the places kept, another one each day. What a plan was already made of is left out.
 idea(k,gone){const l=this.ideas(gone);return l.length?l[Math.abs(ago(k))%l.length]:null},
 // `own` is what a plan was made of: it stays in sight there, whatever became of it.
 // For the line of a plan: the sign of the place a link leads to, or the picture itself.
 mark(id){if(id==='eg0'&&OB.eg9)return{url:false,label:'주섬주섬에서 보기',pic:OB.eg9.c.pic};const c=find(id);if(!c)return null;const p=c.set?.[0],s=p?src(p):c.reel?'img/'+c.reel+'.webp':'',u=!!(c.url&&link(c.url));return{url:u,label:u?web(c)+' 열기':'주섬주섬에서 보기',pic:s?'<img src="'+s+'" alt="" decoding="sync">':sign(c)||(web(c)?clip(21):icon('Bundle',21))}},
 visit(id){const c=find(id),u=c?.url&&link(c.url);if(u)window.open(u.href,'_blank','noopener');else if(c)detail(c)},
 ideas:(gone,own)=>J.items.filter(c=>c.id===own||c.title&&GO.includes(c.cat)&&!gone.has(c.id)).map(c=>{const p=c.set?.[0],s=p?src(p):c.reel?'img/'+c.reel+'.webp':'';return{id:c.id,t:c.title||called(c)||'제목 없는 사진',cat:c.cat,pic:s?'<img src="'+s+'" alt="" decoding="sync">':sign(c)||icon('Bundle',22)}}),
 // What the other one kept before we were joined comes in beside mine; nothing of mine changes.
 join(items=[]){J.items.push(...items.map((c,i)=>({id:uid(),d:plus(today(),-1),t:Date.now()-864e5-i*6e4,...c})));save();draw()},
 reset(items=[]){F=cur=null;J.items=items.map((c,i)=>({id:uid(),d:today(),t:Date.now()-i*6e4,...c}));J.ai={m:today().slice(0,7),n:0};J.look='grid';Object.assign(V,{cat:'전체',who:'전체',type:'전체',order:'최신순',find:false,q:'',top:0});save();draw()},
 // One picture of one's own to try it with.
 trial(){F={tab:'photo',trial:true,shots:[],link:blank(),note:blank()};adder()}}
};
