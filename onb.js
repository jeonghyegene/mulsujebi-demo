// The cover, signing up and the first steps, laid over the app. K is A for someone who starts alone and B for someone who comes with a code. Both open the island once.
// Only the mail, the code, the colour and the name have pages of their own. From there on it is the app itself, and a light falls on what to press next. Each of these can be put off, and the menu always answers.
const Onb=a=>{
const{$,icon,esc,toast,sheet,acts,uid,today,plus,date,key,ymd,nth,still,phone,COLORS,SHAPES,LOGO,blend,jus}=a;
// A step opened by itself has no name yet, so it borrows one.
const nick=()=>name||'몽돌';
const HER='민지',HERCOL='#ffc94d',onb=$('#onb'),obc=$('#obc'),pal=$('#pal'),wait=ms=>new Promise(f=>setTimeout(f,ms)),ex=t=>'<small class="obx">'+t+'</small>';
let K='A',at='join',run=0,name='',col='#2fc79b',mail='',invited=false,expired=false,linked=false,live=false,opened=false,kept=false,shot=false,clock=0;

// ---------- The steps
// A code only adds the moment of being joined. After that each step looks at what the other has left: something is shown, nothing is tried out by oneself.
const FLOW={A:['join','me','cut','pinch','keep','ask','main'],B:['code','me','tie','cut','pinch','keep','ask']},ix=s=>FLOW[K].indexOf(s);
// Where someone is, so that closing the page in the middle loses nothing. Before the mail is proven there is nothing worth keeping.
const JOIN='isle.join.v1',put9=()=>{try{localStorage.setItem(JOIN,JSON.stringify({at,K,name,col,mail,invited,expired,linked,opened,dated,learned,since:a.S.since}))}catch{}a.pearl9()};

// ---------- Pages
// n: how far along; back names what the corner does.
function page({k=at,h='',p='',body='',foot='',back='',cls=''}){
 clearInterval(clock);const l=FLOW[K].slice(0,ix('me')+1),n=l.indexOf(k),was=!onb.hidden&&onb.innerHTML;
 onb.hidden=false;obc.hidden=true;phone.classList.add('obn');onb.className=cls;
 onb.innerHTML='<header>'+(back?'<button class="r0" data-do="'+back+'" aria-label="뒤로">'+icon('ChevronLeft',24)+'</button>':'<span class="r0"></span>')+'<div class="pg" role="progressbar" aria-label="진행" aria-valuemin="1" aria-valuemax="'+l.length+'" aria-valuenow="'+(n+1)+'">'+l.map((_,i)=>'<i'+(i<=n?' class="on"':'')+'></i>').join('')+'</div>'+'<span class="r0"></span></header><main>'+(h?'<h1 tabindex="-1">'+h+'</h1>':'')+(p?'<p class="sub">'+p+'</p>':'')+body+'</main>'+(foot?'<footer>'+foot+'</footer>':'');
 onb.querySelector('main').scrollTop=0;onb.querySelector('h1')?.focus({preventScroll:true});
 if(!still&&onb.animate)onb.querySelector('main').animate([{opacity:0,transform:'translateX('+(was?16:0)+'px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})
}
const big=(d,t,x='')=>'<button class="obb" data-do="'+d+'"'+x+'>'+t+'</button>',low=(d,t,x='')=>'<button class="obg" data-do="'+d+'"'+x+'>'+t+'</button>',txt=(d,t)=>'<button class="obt" data-do="'+d+'">'+t+'</button>',
off0=()=>{clearInterval(clock);onb.hidden=true;onb.innerHTML=''},
// A few words over the app itself, with what can be done about them.
cap=(h,p,b,cls='')=>{obc.className=cls;obc.innerHTML='<h2 tabindex="-1">'+h+'</h2>'+(p?'<p>'+p+'</p>':'')+(b?'<div>'+b+'</div>':'');obc.hidden=false;if(!still&&obc.animate)obc.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.9,.25,1)'})};

// What the other one left: the latest photo to answer, the latest thing kept to look at.
const reply1=()=>{const l=a.S.photos.filter(p=>p.by==='you').map(p=>p.d).sort().at(-1),r=run;home0();if(l===today())return guide({q:'#cards .lens',n:1,h:HER+'가 남긴 오늘 한 컷이에요',p:'카메라를 눌러<br>내 사진으로 답해보세요.',skip:'나중에',hit:camera});
  // Nothing from today: the latest one is shown, and the answer is today's own photo.
  a.sel=l;a.draw();guide({q:'#cards .photo',n:1,ok:'오늘 한 컷 찍기',h:HER+'가 남긴 최근 한 컷이에요',p:'오늘은 내가 먼저 남겨볼까요?',skip:'나중에',hit(){unlit();camera()}})};
// A month as it will look, and the colours to choose from. b: hers is taken.
const pick0=b=>{const T=today(),first=T.slice(0,8)+'01',n=new Date(+T.slice(0,4),+T.slice(5,7),0).getDate(),M=[2,5,6,9,13,14,18,21,22,25,28],Y=b?[3,5,9,12,14,19,22,26,28]:[];return'<div class="cal" aria-hidden="true"><b>'+ +T.slice(5,7)+'월'+ex('예시')+'</b><div>'+'<span></span>'.repeat(date(first).getDay())+Array.from({length:n},(_,i)=>{const d=i+1,m=M.includes(d),y=Y.includes(d);return'<i class="'+(m&&y?'both':m?'me':y?'you':'')+'">'+(m||y?'':d)+'</i>'}).join('')+'</div></div>'+
  '<div class="cs0" role="radiogroup" aria-label="나의 색">'+COLORS.map(([c,t])=>{const no=b&&c===HERCOL;return'<button role="radio" data-do="ob_col" data-c="'+c+'" style="--c:'+c+'" aria-label="'+t+(no?', '+HER+'가 고른 색':'')+'" aria-checked="'+(c===col&&!no)+'"'+(no?' aria-disabled="true"':'')+'>'+(no?'<em>상대</em>':c===col?icon('Check',22):'')+'</button>'}).join('')+'</div>'};
// What the bundle is for, shown in its own list. Links come from wherever they were found: in each place the share button is pressed, turns into our mark, and the thing goes to its row.
// Then a photo that the AI fills in, and what becomes of it all, tried by hand in the diary. Nothing of it is kept.
const im1=n=>'<img src="img/'+n+'.webp" alt="">',map1=(land,road,water,pin)=>'<svg viewBox="0 0 204 176" preserveAspectRatio="xMidYMid slice"><path fill="'+land+'" d="M0 0h204v176H0z"/><path fill="'+water+'" d="M0 128q58-26 104-4t100-14v66H0z"/><g fill="none" stroke="'+road+'" stroke-linecap="round"><path stroke-width="13" d="M-6 62Q70 78 112 40T212 22"/><path stroke-width="9" d="M58-6Q50 60 78 118M150-6q-14 60 14 112M-6 100q50 6 84-6"/></g><path fill="'+pin+'" d="M102 92C88 74 80 65 80 54a22 22 0 0 1 44 0c0 11-8 20-22 38Z"/><circle cx="102" cy="54" r="8.500" fill="#fff"/></svg>',
// n: the place, i: its share button, v: what it looks like there
EX=[
{n:'인스타 릴스',i:'Send',v:()=>im1('o9'),full:true,c:{web:'instagram.com',title:'성수 생면 파스타',set:[{s:'img/o9.webp'}]}},
{n:'유튜브',i:'Share',v:()=>'<p class="pl">'+im1('o6')+'<svg viewBox="0 0 24 24"><path d="M8 5.500v13l11-6.500z"/></svg><u></u></p>',c:{web:'youtube.com',title:'한강 피크닉 명당',set:[{s:'img/o6.webp'}]}},
{n:'네이버 지도',i:'Share',v:()=>map1('#eef3ea','#fff','#cfe6f5','#03c75a'),c:{web:'map.naver.com',title:'아침 여는 빵집',set:[{s:'img/o1.webp'}]}}],
SHOT={cat:'놀거리',title:'빛과 꽃 미디어 전시',memo:'1월 9일 토요일 오후 2시 입장',set:[{s:'img/o8.webp'}]},
// With `ms` the stage is cleared at once and the words come after it, so that what is kept there already is never seen in between.
ex1=(ms=0)=>{
 const r=run,jl=$('#jus .jl');if(!jl||a.tab!=='jus')return next();
 $('#app').scrollTop=0;const v=$('#jus .jv');if(v){v.style.setProperty('--i',1);v.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-checked',i===1))}
 const box=document.createElement('div'),E='cubic-bezier(.32,.72,.25,1)',go=(x,f,o)=>x.animate(f,{fill:'both',easing:E,...o}),calm=still||!box.animate;box.className='jex';box.inert=true;const sw=jl.querySelector('.jsw')||jl;sw.replaceChildren(box);
 // Whichever way the hint goes, the list is its own again.
 let gone=0,part=0,set=!ms;const w=setInterval(()=>{if(!box.isConnected)return clearInterval(w);if(!set&&r===run)return;if(lit?.q==='#jus .jex')return void(gone=0);if(++gone>1){clearInterval(w);jus.draw()}},220),
 live=p=>r===run&&part===p&&box.isConnected&&lit?.q==='#jus .jex',
 row=c=>{const e=document.createElement('div');e.innerHTML='<div>'+jus.row({by:0,kind:'link',memo:'',id:'',...c}).replace(/ data-(do|id)="[^"]*"/g,'')+'</div>';box.prepend(e);return e},
 drop=e=>{const h=e.offsetHeight;go(e,[{height:'0px'},{height:h+'px'}],{duration:560});return h},
 say=(h,p,hit)=>{const was=part;guide({q:'#jus .jex',n:3,h,p,ok:'다음',hit(){unlit();if(r===run){part++;hit()}}});if(was)lit.r.style.transition='none'},
 // One place after the other
 found=n=>{
  const x=EX[n];if(!x||!live(0))return;const f=document.createElement('div');f.className='jexf'+(x.full?' fu':'');f.innerHTML='<h4>'+jus.sign(x.c.web)+x.n+'</h4>'+x.v()+(x.full?'':'<h5>'+x.c.title+'</h5>')+'<b>'+icon(x.i,25)+'</b><b class="lg">'+LOGO+'</b>';
  const old=[...box.children];box.append(f);old.forEach(e=>go(e,[{opacity:1},{opacity:.12}],{duration:260}));
  const[p,l]=f.querySelectorAll('b'),T=n?440:1000;
  go(f,[{opacity:0,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'none'}],{duration:380});
  go(p,[{scale:1},{scale:.74},{scale:1.06}],{delay:T,duration:400,fill:'forwards'});go(p,[{opacity:1},{opacity:0}],{delay:T+310,duration:130,fill:'forwards'});
  go(l,[{opacity:0,scale:.6},{opacity:1,scale:1.12,offset:.6},{opacity:1,scale:1}],{delay:T+310,duration:340});go(l,[{opacity:1},{opacity:0}],{delay:T+(n?620:840),duration:130,fill:'forwards'});
  setTimeout(()=>{if(!live(0)||!f.isConnected)return;const e=row(x.c),q=e.querySelector('.jh0'),B=e.querySelector('.jr'),A=f.getBoundingClientRect(),Q=q.getBoundingClientRect(),k=Q.width/A.width,cut=(A.height-A.width)/2;drop(e);old.forEach(o=>go(o,[{opacity:.12},{opacity:1}],{duration:420}));
   go(f,[{transform:'none',clipPath:'inset(0px round 28px)'},{transform:'translate('+(Q.left+Q.width/2-A.left-A.width/2)+'px,'+(Q.top+Q.height/2-A.top-A.height/2)+'px) scale('+k+')',clipPath:'inset('+cut+'px 0px round '+18/k+'px)'}],{duration:540});go(f,[{opacity:1},{opacity:0}],{delay:500,duration:140,easing:'linear',fill:'forwards'}).onfinish=()=>f.remove();
   go(q,[{opacity:0},{opacity:1}],{delay:470,duration:90});go(B.firstElementChild,[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{delay:320,duration:360});
   setTimeout(()=>found(n+1),n?560:900)},T+(n?700:920))},
 all=()=>{box.replaceChildren();EX.forEach(x=>row(x.c))},
 // The capture is looked over, line by line; it goes to its row, where the words are first only grey, and are then written
 photo=()=>{if(box.children.length!==EX.length||box.querySelector('.jexf'))all();box.getAnimations({subtree:true}).forEach(x=>x.finish());if(calm)return void row(SHOT);
  const old=[...box.children],f=document.createElement('div');f.className='jexf cp';f.innerHTML=im1('o8')+'<p><strong><mark>'+SHOT.title+'</mark></strong><mark>1월 9일 토요일</mark><mark>오후 2시 입장</mark></p><s class="scn"></s><b>'+icon('Sparkle',25)+'</b>';box.append(f);old.forEach(e=>go(e,[{opacity:1},{opacity:.12}],{duration:260}));
  go(f,[{opacity:0,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'none'}],{duration:380});
  const s=f.querySelector('.scn');go(s,[{transform:'translateY(-104%)'},{transform:'translateY(222%)'}],{delay:450,duration:1500,easing:'cubic-bezier(.45,.05,.55,.95)'});
  f.querySelectorAll('mark').forEach((m,i)=>go(m,[{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%'}],{delay:1290+i*170,duration:260}));go(f.querySelector('b'),[{opacity:0,scale:.6},{opacity:1,scale:1}],{delay:420,duration:300});
  setTimeout(()=>{if(!live(1)||!f.isConnected)return;const e=row(SHOT),q=e.querySelector('.jh0'),B=e.querySelector('.jr').firstElementChild,[b,m,p]=B.children,A=f.getBoundingClientRect(),Q=q.getBoundingClientRect(),k=Q.width/A.width,cut=(A.height-A.width)/2,bars=document.createElement('u');
   B.style.height=B.offsetHeight+'px';B.style.position='relative';for(const x of[b,m,p])x.style.opacity=0;bars.innerHTML='<i style="width:66%;height:17px"></i><i style="width:32%"></i><i style="width:82%"></i>';B.append(bars);drop(e);old.forEach(o=>go(o,[{opacity:.12},{opacity:1}],{duration:420}));
   go(f,[{transform:'none',clipPath:'inset(0px round 28px)'},{transform:'translate('+(Q.left+Q.width/2-A.left-A.width/2)+'px,'+(Q.top+Q.height/2-A.top-A.height/2)+'px) scale('+k+')',clipPath:'inset('+cut+'px 0px round '+18/k+'px)'}],{duration:560});go(f,[{opacity:1},{opacity:0}],{delay:520,duration:140,easing:'linear',fill:'forwards'}).onfinish=()=>f.remove();go(q,[{opacity:0},{opacity:1}],{delay:490,duration:90});go(bars,[{opacity:0},{opacity:1}],{delay:250,duration:250});
   setTimeout(()=>{if(!live(1))return;const w=[b,p].map(x=>x.textContent),n=w[0].length,all=n+w[1].length;b.textContent=p.textContent='';b.style.opacity=p.style.opacity=1;let i=0;[...bars.children].forEach((x,k)=>go(x,[{opacity:1},{opacity:0}],{delay:[0,n*48,n*48+160][k],duration:130}));setTimeout(()=>{m.style.opacity=1},n*48+90);
    const z=setInterval(()=>{if(!e.isConnected)return clearInterval(z);i++;if(i<=n)b.textContent=w[0].slice(0,i);else if(i>n+4)p.textContent=w[1].slice(0,i-n-4);if(i>=all+4)clearInterval(z)},48)},1750)},2350)};
 // The diary itself, on the next free day of a weekend: one of the places just kept is offered there, is pressed by hand, and becomes the plan of that day.
 const offer=()=>{const T=today(),w=date(T).getDay();let k='',n=0;for(n=1;n<29;n++){const q=date(T);q.setDate(q.getDate()+n);if(q.getDay()%6)continue;k=key(q);if(!a.S.plans?.some(p=>p.k==='plan'&&p.d<=k&&k<=(p.e||p.d)))break}
  const c=EX[0].c;OB.eg9={k,on:false,c:{id:'eg0',t:c.title,pic:'<img src="'+c.set[0].s+'" alt="" decoding="sync">'},plan:{id:'eg0',d:k,t:c.title,h:'',k:'plan',j:'eg0'}};
  a.look0(k);a.show('log');a.draw();$('#app').scrollTop=0;const q='#cards>.here .jb9';
  setTimeout(()=>{if(r!==run||!OB.eg9)return;const e=$(q);if(!e)return next();if(!calm)e.animate([{scale:1},{scale:1.025},{scale:1}],{duration:1500,iterations:Infinity,easing:'ease-in-out'});
   guide({q,n:3,h:(n<7&&w?'이번':'다음')+' 주말, 어디 갈까요?',p:'둘이 담아둔 곳을 추천해 드려요.<br>아래 카드를 눌러 약속을 잡아보세요.',skip:'건너뛰기',hit(){unlit();const e=$(q);if(!calm)e?.animate([{scale:1},{scale:.955},{scale:1}],{duration:220});
    setTimeout(()=>{if(r!==run||!OB.eg9)return;OB.eg9.on=true;a.plan5();setTimeout(()=>{if(r===run)next()},1500)},calm?0:200)}})},calm?0:520)};
 const start=()=>{if(r!==run||a.tab!=='jus'||!box.isConnected)return void(set=true);say('어디서든 공유 한 번이면 끝','릴스, 유튜브, 지도까지<br>보던 자리에서 바로 담겨요.',()=>{
  say('사진은 AI로 채워요','캡처만 올리면<br>제목과 메모를 대신 적어줘요.',offer);photo()});
 if(calm)all();else setTimeout(()=>found(0),350);set=true};
 ms?setTimeout(start,ms):start()
};
const STEP={
 join(){cover()},
 code(){code0()},
 me(){
  const b=K==='B';
  if(b&&col===HERCOL)col='#2fc79b';a.S.col={me:col,you:b?HERCOL:col==='#ffc94d'?'#ff8f7a':'#ffc94d'};a.tint();
  page({back:'ob_back',h:'마음에 드는 색을<br>골라주세요',p:'내가 올린 날이 달력에 이 색으로 표시되고,<br>앱의 테마와 아이콘도 이 색으로 바뀌어요.',body:
  pick0(b)+
  '<label class="fl0"><span>이름</span><span class="in9"><input id="obname" maxlength="8" enterkeyhint="done" autocomplete="off" placeholder="상대가 보게 될 이름" value="'+esc(name)+'"><small>'+name.length+'/8</small></span></label><p class="hint">색깔과 이름은 언제든 바꿀 수 있어요.</p>',foot:big('ob_me','시작하기',name?'':' disabled')})},
 cut(){if(a.S.photos.some(p=>p.by==='you'))return reply1();home0();guide({q:'.golab .lens,.card .lens',n:1,h:K==='B'?'첫 사진을 남겨볼까요?':'오늘 한 컷, 남겨볼까요?',p:K==='B'?HER+'도 아직 안 남겼어요.<br>카메라를 눌러 먼저 남겨보세요.':'하루에 딱 한 장이면 돼요.<br>카메라를 눌러보세요.',skip:'나중에 남기기',hit:camera})},
 pinch,
 keep(){kept=false;const r=run,why1=ms=>r===run&&ex1(ms);
  if(a.tab==='jus'&&!pal.open)return why1();home0();guide({q:'#nav [data-t=jus]',n:3,h:'둘만의 데이트 보관함, 주섬주섬',p:'맛집 링크부터 전시 캡처까지,<br>함께 모아두고 다음 데이트를 골라요.',skip:'건너뛰기',hit(){unlit();acts.tab($('#nav [data-t=jus]'));why1(still?0:480)}})},
 ask(){if(a.tab!=='log'&&a.tab!=='jus')a.show('log');stay0();if(linked)return guide({q:'#nav [data-t=isle]',n:4,h:(put0?'담았어요!<br>':'')+'이제 둘의 섬을 열어볼까요?',p:HER+'와 함께 가꿀 섬이<br>기다리고 있어요.',skip:'나중에',hit(){unlit();OB.opening()}});guide({q:'#nav [data-t=isle]',n:4,h:(put0?'담았어요!<br>':'')+'이제 둘이 함께 써볼까요?',p:'둘의 섬에서 상대를 초대할 수 있어요.',skip:'나중에',hit(){unlit();done0();a.show('isle')}})},
 tie(){home0();obc.className='ctr';cap('<span class="tie" aria-hidden="true"><i style="background:'+HERCOL+'"></i><i style="background:'+col+'"></i><b></b></span>'+HER+'와 연결됐어요','이제 서로의 사진과 주섬주섬을 같이 봐요.<br>둘 다 올린 날은 두 색이 반반으로 만나요.',big('ob_next','둘러보기'),'ctr');
  if(!still){const[x,y,z]=obc.querySelector('.tie').children,e='cubic-bezier(.4,0,.2,1)';x.animate([{transform:'translateX(-52px)'},{transform:'none'}],{duration:900,delay:250,easing:e,fill:'backwards'});y.animate([{transform:'translateX(52px)'},{transform:'none'}],{duration:900,delay:250,easing:e,fill:'backwards'});z.animate([{transform:'scale(.6)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:480,delay:1100,easing:'ease-out',fill:'backwards'})}},
 main(){off0();tidy();phone.classList.remove('obn','obi');if(live){live=false;OB.dress=false;Walk.stop()}if(a.tab==='isle'){a.today0();a.show('log');a.draw()}dot()},
 fog:open1,plan:plan1,stone:stone1,land:land1,tips:tips1
};
let clash=false,dated=false,lit=null,tipping=0;
// The steps that anyone may walk away from. Another tab is simply opened: the bundle has a hint of its own there, and the rest is over.
// Only the pinch has to be learned. Whoever went past it meets it on coming back to the diary.
let learned=false,back1=false;
const FREE=['cut','keep','ask'],done0=()=>{eg0();run++;tidy();unlit();OB.sent=OB.uncam=null;phone.classList.remove('obn');at='main';put9()};
OB.lit=()=>!!lit;
// The first time our two are looked at large, the way to pass them on is pointed out. A tap anywhere else puts the hint away and does what it would have done.
OB.share=()=>guide({host:$('#day'),q:'#days>:not([inert]) .cutb',n:0,of:0,h:'이 두 컷, 공유해볼까요?',p:'한 장으로 예쁘게 묶어서<br>저장하거나 보낼 수 있어요.',skip:'알겠어요',off(){},hit(b){unlit();acts.cut(b)}});
$('#day').addEventListener('close',()=>{if(lit?.host===$('#day'))unlit()});
OB.roam=to=>{if(to==='log'&&!learned&&!live&&(at==='main'||FREE.includes(at))){done0();at='pinch';back1=true;put9();const r=run;return void setTimeout(()=>r===run&&a.tab==='log'&&STEP.pinch(),still?0:900)}const eg=OB.eg9;if(!FREE.includes(at)||at==='keep'&&to==='jus'&&!eg)return;done0();if(to!=='jus'||eg)return;at='keep';put9();const r=run;setTimeout(()=>r===run&&a.tab==='jus'&&STEP.keep(),still?0:520)};
// Out of the opening of the island, which waits until it is asked for again.
OB.leave=()=>live&&!opened?(go('main'),true):false;
// Stepping into the app is a moment of its own: my colour fills the screen, says hello, and slips into today on the calendar. Only after a breath does the first hint come.
const hello=async b=>{
 const r=++run,ok=()=>r===run,o=phone.getBoundingClientRect(),c=(b||phone).getBoundingClientRect(),w=document.createElement('div'),at0=(x,y,q)=>({clipPath:'circle('+q+'px at '+x+'px '+y+'px)'}),R=Math.hypot(o.width,o.height);
 w.className='wl0';w.setAttribute('role','status');w.innerHTML='<div>'+LOGO+'<b>'+esc(nick())+'님, 반가워요</b><span>'+(K==='B'?HER+'가 기다리고 있었어요':'오늘부터 하루 한 컷씩 모아봐요')+'</span></div>';phone.append(w);
 if(!still)w.animate([at0(c.left-o.left+c.width/2,c.top-o.top+c.height/2,0),at0(o.width/2,o.height*.55,R)],{duration:1100,easing:'cubic-bezier(.45,0,.4,1)'});
 await wait(still?0:1100);if(!ok())return;off0();home0();await wait(1500);if(!ok())return;
 const day=$('#flow [data-k="'+today()+'"]'),d=day?.getBoundingClientRect();
 if(still||!d)w.remove();else{const q=phone.getBoundingClientRect(),x=d.left-q.left+d.width/2,y=d.top-q.top+d.height/2;w.firstChild.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'});
  const m=w.animate([at0(x,y,R),{...at0(x,y,d.width/2),offset:.86},at0(x,y,0)],{duration:820,easing:'cubic-bezier(.55,0,.2,1)',fill:'forwards'});
  $('#nav').animate([{transform:'translate(-50%,120px)'},{transform:'translate(-50%,0)'}],{duration:560,delay:420,easing:'cubic-bezier(.2,.9,.25,1.1)',fill:'backwards'});$('#add').animate([{opacity:0},{opacity:1}],{duration:300,delay:760,fill:'backwards'});
  await m.finished.catch(()=>{});w.remove();if(ok())day.animate([{transform:'scale(1)'},{transform:'scale(1.22)',offset:.4},{transform:'none'}],{duration:420,easing:'ease-out'})}
 await wait(still?200:900);if(ok())next()};
// Into the app: the first time the last page lifts off it.
const stay0=()=>{obc.hidden=true;phone.classList.remove('obn');if(onb.hidden)return;if(still||!onb.animate)return off0();clearInterval(clock);const e=onb.cloneNode(true);e.removeAttribute('id');e.className+=' up0';e.inert=true;e.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));off0();phone.append(e);e.animate([{transform:'none',opacity:1},{transform:'translateY(-9%) scale(1.03)',opacity:0}],{duration:420,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'}).onfinish=()=>e.remove()},
home0=()=>{a.S.col.me=col;a.tint();a.today0();a.show('log');a.draw();$('#app').scrollTop=0;stay0()},
// One thing is lit and the rest waits. Only that thing answers, besides the words beside it.
GN=()=>4,unlit=()=>{if(!lit)return;cancelAnimationFrame(lit.id);lit.r.remove();lit.b.remove();lit=null},
guide=({q,n,h,p,hit,ok,pic,spot,host,skip,off=next,of=GN()})=>{unlit();const on0=host||phone;const r=document.createElement('i'),b=document.createElement('div');r.className=spot?'sp0 tap0':'sp0';if(spot)q='.tap0';const wide0=ok&&!spot&&q!=='#add';b.className='gb0';b.setAttribute('role','dialog');b.setAttribute('aria-label',h.replace(/<[^>]+>/g,' '));b.innerHTML=(pic?'<img src="'+pic+'" alt="가장 최근에 담은 사진">':'')+'<h2 tabindex="-1">'+h+'</h2><p>'+p+'</p><div><span'+(of?' aria-label="'+of+'개 중 '+n+'번째"':'')+'>'+Array.from({length:of},(_,i)=>'<i'+(i===n-1?' class="on"':'')+'></i>').join('')+'</span>'+'<em>'+(skip?'<button data-g="skip">'+skip+'</button>':'')+(ok?'<button data-g="ok">'+ok+'</button>':'')+'</em></div><u></u>';on0.append(r,b);
 const me=lit={r,b,q,hit,off,host,id:0,n:0},put=()=>{if(lit!==me)return;const e=spot?spot():[...document.querySelectorAll(q)].find(x=>x.getClientRects().length);if(e){const o=on0.getBoundingClientRect(),c=spot?e:e.getBoundingClientRect(),g=wide0?6:7,x=Math.max(4,c.left-o.left-g),y=Math.max(4,c.top-o.top-g),w=Math.min(o.width-8,c.width+g*2),z=Math.min(o.height-y-8,c.height+g*2),R=spot?99:parseFloat(getComputedStyle(e).borderTopLeftRadius)||0;r.style.cssText='left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+z+'px;border-radius:'+(wide0?30:Math.min(z/2,Math.max(R,20)+g))+'px';
   const H=z,W=b.offsetWidth,T=b.offsetHeight,up=!wide0&&y-T-18>10,X=Math.max(14,Math.min(o.width-W-14,x+w/2-W/2));b.style.transform='translate('+X+'px,'+(up?y-T-18:Math.min(o.height-T-14,y+H+18))+'px)';b.classList.toggle('dn',!up);b.style.setProperty('--x',Math.max(28,Math.min(W-28,x+w/2-X))+'px');if(!me.n++){r.classList.add('on');b.classList.add('on');b.querySelector('h2').focus({preventScroll:true})}}me.id=requestAnimationFrame(put)};put()};
const past0=e=>{if(!lit||e.target.closest?.('.gb0')||e.target.closest?.(lit.q))return false;if(lit.host)return true;const t=FREE.includes(at)&&e.target.closest?.('#nav button');return!!t&&t.dataset.t!==a.tab};
document.addEventListener('click',e=>{if(!lit||pal.open&&!lit.host)return;if(past0(e))return unlit();const g=e.target.closest?.('.gb0 [data-g]'),t=e.target.closest?.(lit.q);if(lit.b.contains(e.target)&&!g)return e.stopPropagation();e.stopPropagation();e.preventDefault();
 if(g){if(g.dataset.g==='ok')return lit.hit();const f=lit.off;unlit();return f()}if(t){const f=lit.hit,c=e.target.closest('[data-do]');return f===camera?(unlit(),camera()):f(c)}
 if(!still)lit.r.animate([{scale:1},{scale:1.09},{scale:1}],{duration:300})},true);
// Swipes and scrolls wait as well.
for(const k of['pointerdown','touchstart','wheel'])document.addEventListener(k,e=>{if(!lit||pal.open&&!lit.host||e.target.closest?.('.gb0')||e.target.closest?.(lit.q)||past0(e))return;e.stopPropagation();if(k!=='pointerdown'&&e.cancelable)e.preventDefault()},{capture:true,passive:false});
// In the moments between two hints only the menu answers, and while the island is being opened nothing does.
const REST='#app,#isle,#nav,#add',held=e=>{const t=e.target;if(lit||at==='main'||at==='stone'||!t.closest?.(REST)||at==='fog'&&t.closest('.gear1 [data-do=set]'))return false;
 if(at==='pinch')return!t.closest('#app');if(FREE.includes(at))return!t.closest('#nav');if(at==='tips')return tipping>0;return true};
for(const k of['click','pointerdown','touchstart','wheel','keydown'])document.addEventListener(k,e=>{if(k==='keydown'&&!/^(Enter| |Arrow.*)$/.test(e.key)||!held(e))return;e.stopPropagation();if(k!=='pointerdown'&&e.cancelable)e.preventDefault()},{capture:true,passive:false});
const eg0=()=>{if(!OB.eg9)return;OB.eg9=null;a.today0();a.draw()},
go=s=>{eg0();at=s;run++;phone.classList.remove('gear1');tipping=0;unlit();if(s==='join'||s==='code')try{localStorage.removeItem(JOIN)}catch{}else put9();STEP[s]()},next=()=>go(FLOW[K][ix(at)+1]||'main');

// ---------- From the start: an empty diary, or, with a code, the one the partner already keeps
// What the partner has left depends on the code, so that each case can be seen. 1: no photos, 2: nothing in the bundle, 4: nothing from today.
const CODES={111111:3,222222:0,333333:6};let lack=2;
const past=()=>[[-3,'o1','빵 냄새 못 참지','12:20'],[-1,'o6','볕 좋다','14:02'],[0,'o2','퇴근길 노을 예쁘지',12]].filter(x=>!(lack&1)&&!(lack&4&&!x[0])).map(([d,s,c,m])=>({id:uid(),d:plus(today(),d),by:'you',src:'img/'+s+'.webp',cap:c,...(d?{t:m}:{ts:Date.now()-m*6e4})}));
function begin(k){
 K=k;at=FLOW[k][0];col='#2fc79b';clash=dated=false;run++;tipping=0;learned=back1=false;part='';unlit();clearInterval(clock);OB.sent=OB.uncam=null;OB.dress=false;OB.quiet=true;Walk.veil({folk:[true,true],flag:true,t:0});tidy();pal.hard?.();
 linked=opened=live=expired=invited=shot=false;OB.solo=k==='A';
 const b=k==='B';lack=2;
 a.fresh0(b?past():[],{name:b?HER:'상대',since:b?plus(today(),-3):today(),col:{me:col,you:HERCOL},look:{me:{hat:-1,rock:1},you:b?{hat:-1,glasses:true}:{hat:-1,rock:1}},nm9:b?'몽돌섬':'',wy9:'함께한 지',sky:'auto',sky1:1});
 jus.reset([]);phone.classList.remove('obn','obi');dot();go(at)
}
// Which view was open is noted as the page goes away.
const SEEN='isle.seen.v1',note9=()=>{if(opened)try{localStorage.setItem(SEEN,JSON.stringify({tab:a.tab,home:!phone.classList.contains('in')}))}catch{}};
addEventListener('pagehide',note9);document.addEventListener('visibilitychange',()=>document.hidden&&note9());
// Back after the page was closed: finished, somewhere in the middle, or not begun.
// Logged out, everything is kept behind the cover, and the mail and its code bring it back.
let out=false;const OUT='isle.out.v1',login9=()=>{out=false;try{localStorage.removeItem(OUT)}catch{}stay0();resume()};
function resume(){
 let j=null;try{j=JSON.parse(localStorage.getItem(JOIN))}catch{}
 if(j?.at&&localStorage.getItem(OUT)){out=true;K='A';at='join';mail=j.mail||'';a.enter();return cover()}
 if(!j?.at){const c=/[?&]i=([A-Za-z0-9]{6})(&|$)/.exec(location.search)?.[1];begin(c?'B':'A');if(c){const r=run;setTimeout(()=>r===run&&filled(c),700)}return a.enter()}
 ({K,name,col,mail,invited,expired,linked,opened,dated}=j);
 // The name given on signing up is mine on both phones.
 if(name&&!a.S.flip&&(a.S.alt?.name??'자기')==='자기'){(a.S.alt??={}).name=name;a.save()}learned=j.learned??!/^(me|tie|cut|pinch)$/.test(j.at);const S=a.S;
 if(opened){at='main';dot();a.pearl9();let w=null;try{w=JSON.parse(localStorage.getItem(SEEN))}catch{}if(w?.home)return;if(w&&w.tab!=='log')a.show(w.tab);return a.enter()}
 // The made-up year of the pinching step may have been written down with the rest.
 if(j.since)S.since=j.since;S.photos=S.photos.filter(p=>!p.eg);shot=S.photos.some(p=>p.by==='me');OB.quiet=true;OB.solo=!linked;a.save();a.draw();dot();a.enter();
 const s=j.at==='plan'?'fog':j.at;
 // Allowing the camera may reload the page; then the camera is already open again.
 if(s==='cut'&&$('#shot').classList.contains('on')){at=s;return heard()}
 go(s);if(s==='main'&&invited&&!linked){a.show('isle');expired||accept()}
}
const HERS=()=>[{by:1,kind:'photo',cat:'맛집',title:'이번 주말 연남동 맛집 후보',memo:'토요일에 갈까?',set:['o9','o1','o7'].map(n=>({s:'img/'+n+'.webp'}))},{by:1,kind:'link',cat:'맛집',web:'instagram.com',reel:'o9',from:'pasta.note',title:'성수에서 꼭 가봐야 할 생면 파스타 5곳',memo:'두 번째 가게에서 트러플 파스타 먹어보자!'},{by:1,kind:'photo',cat:'놀거리',title:'빛이랑 꽃, 전시 데이트',memo:'',set:[{s:'img/o8.webp'}]},{by:1,kind:'memo',cat:'메모',title:'같이 볼 영화',memo:'주말에 하나 골라서 보자'}];

// ---------- The cover: our month, larger than the page, is the water. A pebble skips across it. Where it first touches, a day takes both our photos and the first line is said; at the second a day turns into a thing kept, with the second line; then it sits down as the app's mark.
// Afterwards any day may be touched, and the pebble hops there.
// g empty, m mine, y theirs, 1 the first touch, 2 the second.
const SEA='g m g g g|y 1 g g m|g g 2 g g|g y g g g|m g g y g'.split('|').map(r=>r.split(' ')),TINT={m:'#2fc79b',y:'#ffc94d'},half=(n,x,p)=>'<img src="img/'+n+'.webp" alt="" draggable="false" style="left:'+x+';width:50%;object-position:'+p+'">',
SEEN0={1:half('o1','0','30% 50%')+half('o3','50%','78% 50%'),2:'<img src="img/o7.webp" alt="" draggable="false" style="left:0;width:100%;object-position:60% 90%">'};
let calm=false;
function cover(){
 const quick=calm||still;calm=false;
 page({cls:'cv0',body:'<div class="se0"><div class="gr0" aria-hidden="true"></div><h1 tabindex="-1"><span>오늘의 한 장은 둘의 달력에,</span><span>내일의 데이트는 둘의 보관함에서.</span></h1><svg class="pe0" viewBox="0 0 390 560" role="img" aria-label="물수제비"><g class="lg0"><path class="wv0" d="M5 48Q18 43 32 44Q52 39 59 44C66 50 45 56 29 56C11 57-4 54 5 48M12 50C18 54 48 51 52 46Q27 51 12 50" fill-rule="evenodd"/><g class="dr0"><ellipse cx="53" cy="15" rx="4" ry="7" transform="rotate(32 53 15)"/><circle cx="59" cy="27" r="3"/></g></g><g class="pb0"><path d="M7 36C3 30 9 19 19 15C30 11 40 13 43 21C46 30 39 37 25 39C16 41 10 40 7 36Z"/><g class="ey0"><ellipse cx="25" cy="25" rx="2.3" ry="3.3"/><ellipse cx="35" cy="23" rx="2.3" ry="3.3"/></g></g></svg></div>',foot:big('ob_mail',out?'이메일로 로그인하기':'이메일로 시작하기')+(out?'':txt('ob_code1','초대 코드가 있어요'))});
 skip3(quick)
}
async function skip3(quick){
 const w=onb.querySelector('.se0'),main=w.parentNode,q=s=>w.querySelector(s),gr=q('.gr0'),pb=q('.pb0'),ey=q('.ey0'),wv=q('.wv0'),dr=q('.dr0'),lg=q('.lg0'),pe=q('.pe0'),lines=w.querySelectorAll('h1 span'),Z=1.08,cells=[];
 const c01=v=>Math.max(0,Math.min(1,v)),mix=(a,b,u)=>a+(b-a)*u,lin=(a,b,t)=>c01((t-a)/(b-a)),soft=u=>u*u*(3-2*u),near=(d,s)=>Math.exp(-d*d/(s*s)),spring=u=>u>=1?1:1-Math.exp(-6.5*u)*Math.cos(6.5*u),set=(e,v)=>e.setAttribute('transform',v),far=(c,h)=>Math.hypot(c.x-h.x,c.y-h.y)/104,
 fit=()=>{const W=main.clientWidth,h=main.clientHeight,z=Math.max(W/508,Math.min(W/390*1.05,h/566));w.style.transform='translateX(-50%) scale('+z+')'},
 dress9=(c,k,b)=>{c.k=k;c.b=b;c.e.innerHTML='<u'+(TINT[k]?' style="background:'+TINT[k]+'"':'')+'>'+(SEEN0[k]||'')+'</u>'};
 // The way: a and b are where its underside is, h how high it goes in between; x and y are the middle of the day it touches.
 const way=[{t0:0,t1:.5,a:[-60,40],b:[91,108],h:24},{t0:.5,t1:1.12,a:[91,108],b:[195,212],h:62},{t0:1.12,t1:1.74,a:[195,212],b:[290.6,303],h:52}];for(const s of way){s.x=s.b[0];s.y=s.b[1]-18}
 SEA.forEach((r,y)=>r.forEach((k,x)=>{const e=document.createElement('i'),c={e,x:-13+104*x,y:-20+104*y,k:'g'};e.style.left=c.x+'px';e.style.top=c.y+'px';e.onclick=()=>hop(c);gr.append(e);cells.push(c);if(k!=='g'){const h=way[k==='1'||k==='m'?0:1];dress9(c,k,h.t1+far(c,h)*.075)}}));
 const draw=t=>{
  const s=way.find(s=>t<s.t1),air=s&&t>=s.t0,l=way.filter(s=>s.t1<=t).at(-1);let x,y,r,v=0,at;
  if(air){const u=(t-s.t0)/(s.t1-s.t0);x=mix(s.a[0],s.b[0],u);y=mix(s.a[1],s.b[1],s.t0?u:u*u)-4*s.h*u*(1-u);r=(u-.5)*30*Math.sign(s.b[0]-s.a[0]||1);if(s.rest){v=1-lin(s.t0,s.t0+.12,t);at=s.a}}
  else{const d=t-l.t1;[x,y]=at=l.b;y+=6*Math.exp(-6*d)*Math.sin(11*d);r=d>1.3?0:10*Math.exp(-5*d)*Math.cos(11*d);v=soft(lin(0,.35,d))}
  let sq=0,up=0;for(const s of way){const d=t-s.t1;sq+=.3*near(d-.012,.055);up+=.13*(near(d-.13,.065)+near(d+.1,.06))+(s.rest?.12*near(t-s.t0-.06,.05):0)}
  const sy=1-sq+up,sx=1/Math.sqrt(sy);set(pb,'translate('+x+' '+y+') scale('+Z+') rotate('+r+') scale('+sx+' '+sy+') translate(-25 -39)');ey.style.transform='scaleY('+(1-.85*Math.max(...way.map(s=>near(t-s.t1-.03,.05))))+')';
  // On a day already filled it is white.
  pe.classList.toggle('wh0',!!(air&&t>s.t0+.6*(s.t1-s.t0)?s:l)?.wh);
  lines.forEach((e,i)=>{const b=i?1.12:.5,s=spring(lin(b,b+.75,t));e.style.opacity=lin(b,b+.16,t);e.style.transform='translateY('+(1-s)*20+'px)'});
  // From where it is touched a wave runs through the days, and our colours come with it.
  for(const c of cells){let z=1;for(const h of way){const d=far(c,h),q=t-h.t1-d*.075;if(q>0&&q<1.6)z-=.17*Math.exp(-4.6*q)*Math.sin(12*q)*Math.exp(-.28*d)}c.e.style.transform='scale('+z+')';if(c.k!=='g'){const q=t-c.b;c.e.firstChild.style.opacity=soft(lin(0,.22,q));c.e.style.borderRadius=c.k==='2'?mix(46,24,spring(lin(.02,.7,q)))+'px':''}}
  wv.style.opacity=v;set(wv,'translate(32 50) scale('+(.25+.75*v)+') translate(-32 -50)');set(dr,'translate('+(1-v)*20+' '+(1-v)*28+') scale('+v+')');if(at)set(lg,'translate('+(at[0]-25*Z)+' '+(at[1]-39*Z)+') scale('+Z+')')
 };
 // Nothing is drawn while nothing moves. A frame that comes late slows the pebble down; it never makes it jump.
 let t=0,was=0,on=false,turns=0;
 const step=n=>{if(!w.isConnected){OB.busy=on=false;return}t+=was?Math.min(.034,(n-was)/1000):0;was=n;draw(t);if(t>2.3)OB.busy=false;if(t<way.at(-1).t1+2)requestAnimationFrame(step);else on=false},go1=()=>{if(on)return;on=true;was=0;requestAnimationFrame(step)};
 // The empty day it leaves keeps a photo or a colour.
 function hop(c){const l=way.at(-1);if(t<l.t1+.35||far(c,l)<.2)return;const o=cells.find(o=>far(o,l)<.2),s={t0:t,t1:t+.42+.05*Math.min(4,far(c,l)),a:l.b,b:[c.x-8.4,c.y+11],h:58,rest:true,x:c.x,y:c.y,wh:c.k!=='g'};if(o?.k==='g')dress9(o,['1','m','2','y'][turns++%4],t+.08);way.push(s);if(way.length>6)way.shift();if(still){t=s.t1+3;return draw(t)}go1()}
 fit();const ro=window.ResizeObserver&&new ResizeObserver(()=>w.isConnected?fit():ro.disconnect());ro?.observe(main);
 if(quick){t=9;return draw(t)}
 OB.busy=true;draw(0);await Promise.race([Promise.all([document.fonts?.ready,...[...gr.querySelectorAll('img')].map(e=>e.decode().catch(()=>{}))]),wait(1400)]);if(w.isConnected)go1();else OB.busy=false
}

// ---------- Signing up
const okmail=t=>/^\S+@\S+\.\S{2,}$/.test(t),TERMS=[['이용약관 동의',1],['개인정보 처리방침 동의',1],['새 소식 받기',0]];let agree=[0,0,0];
function mail1(){page({cls:out?'np':'',back:'ob_back',h:'이메일을 알려주세요',p:(K==='B'?'가입하면 '+HER+'와 바로 연결돼요.<br>':'')+'비밀번호 없이 인증번호로 로그인해요.',body:'<label class="fl0"><span class="in9"><input id="obmail" type="email" inputmode="email" autocomplete="off" autocapitalize="none" enterkeyhint="send" placeholder="name@example.com" aria-label="이메일" value="'+esc(mail)+'"></span></label>',foot:big('ob_send','인증번호 받기',okmail(mail)?'':' disabled')});$('#obmail').focus({preventScroll:true})}
// One button agrees to what is needed and sends the number. The news is only for those who tick it.
function terms1(){agree=[1,1,0];sheet('<h2 id="palt">약관에 동의해 주세요</h2><div class="gr tm">'+TERMS.map(([t,m],i)=>'<div><button data-do="ob_ok" data-n="'+i+'" aria-pressed="'+!!m+'"><i>'+icon('Check',15)+'</i><span>'+(m?'<em>필수</em>':'<em class="op">선택</em>')+t+'</span></button>'+(i<2?'<button class="se" data-do="ob_see" data-n="'+i+'" aria-label="'+t.replace(' 동의','')+' 보기">'+icon('ChevronRight',18)+'</button>':'')+'</div>').join('')+'</div><button class="ok pri" data-do="ob_agree">동의하고 인증번호 받기</button>')}
const ticks=()=>{pal.querySelectorAll('[data-do=ob_ok]').forEach((b,i)=>b.setAttribute('aria-pressed',!!agree[i]));const b=pal.querySelector('[data-do=ob_agree]');if(b)b.disabled=!(agree[0]&&agree[1])};
function code1(){
 let left=180;page({cls:out?'np':'',back:'ob_mail',h:'인증번호를 입력해 주세요',p:'<b>'+esc(mail)+'</b><br>메일로 보낸 6자리 숫자예요.',body:'<label class="cd"><input id="obcode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-label="인증번호 6자리"><span aria-hidden="true">'+'<i></i>'.repeat(6)+'</span></label><div class="tm0"><span role="timer">3:00</span><button data-do="ob_again">다시 보내기</button></div><p class="hint">메일이 안 보이면 스팸함도 확인해 주세요.</p><p class="hint sm">데모라 메일은 가지 않아요. 아무 숫자 6자리나 넣어보세요.</p>'});
 const e=$('#obcode');e.focus({preventScroll:true});clock=setInterval(()=>{left=Math.max(0,left-1);const s=onb.querySelector('[role=timer]');if(!s)return clearInterval(clock);s.textContent=left?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'시간이 지났어요';s.classList.toggle('no',!left)},1000);code1.again=()=>{left=180;e.value='';cells();e.focus();toast('새 번호를 보냈어요')}
}
const cells=()=>{const v=onb.querySelector('.cd input').value;onb.querySelectorAll('.cd i').forEach((x,i)=>{x.textContent=v[i]||'';x.classList.toggle('on',i===v.length)})};
// An invitation can also be typed in. One that is used or too old says so and what to do.
function code0(on=false){code0.on=on;if(on)col=a.S.col.me;page({k:'code',cls:on?'np':'',back:on?'ob_uncode2':'ob_uncode',h:'초대 코드를 넣어주세요',p:on?'연결되면 서로 지금까지 남긴 사진과<br>주섬주섬이 한곳에 합쳐져요.':'상대가 보낸 6자리 코드예요.',body:'<label class="cd"><input id="obinv" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="6" aria-label="초대 코드 6자리"><span aria-hidden="true">'+'<i></i>'.repeat(6)+'</span></label><p class="er0" role="alert"></p><div class="try0"><p>데모라 아무 글자 6자리나 돼요. 아래 코드는 이렇게 달라요.</p><dl>'+[...(on?[['444444','내가 보낸 초대가 만료됐을 때']]:[]),['111111','상대가 아직 아무것도 안 남겼을 때'],['222222','상대가 주섬주섬도 담아뒀을 때'],['333333','상대가 오늘 사진은 아직일 때'],['000000','만료된 코드']].map(([c,x])=>'<dt>'+c+'</dt><dd>'+x+'</dd>').join('')+'</dl></div>'});$('#obinv').focus({preventScroll:true})}
// Whose code it is, is said before anything is shared: a wrong one must not open two diaries to each other. Turned down or closed, the boxes are empty again.
let tie9=null;const tie0=(code,f)=>{tie9=()=>{lack=CODES[code]??2;f()};sheet('<h2 id="palt">'+HER+'님과 연결할까요?</h2><p style="margin-top:6px">연결하면 지금까지 서로 남긴 사진과<br>주섬주섬, 약속을 함께 볼 수 있어요.</p><button class="ok pri" data-do="ob_tie">연결하기</button><button class="del gray" data-do="shutpal">취소</button>')};
pal.addEventListener('close',()=>{if(!tie9||pal.open)return;tie9=null;const e=$('#obinv');if(!e)return;e.value='';onb.querySelector('.cd').classList.remove('fin0');cells();e.focus({preventScroll:true})});
// What an invitation link does: the code is already there.
const filled=v=>{const e=$('#obinv');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.blur()};
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='obmail'){mail=t.value.trim();onb.querySelector('[data-do=ob_send]').disabled=!okmail(mail)}
 if(t.id==='obname'){name=t.value.trim();t.nextElementSibling.textContent=t.value.length+'/8';onb.querySelector('[data-do=ob_me]').disabled=!t.value.trim()}
 if(t.id==='obinv'){t.value=t.value.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,6);cells();const er=onb.querySelector('.er0');er.textContent='';if(t.value==='000000'){er.textContent='이미 쓴 초대이거나 기간이 지났어요. 새 초대를 부탁해 주세요.';return}if(t.value.length===6){const r=run;t.blur();onb.querySelector('.cd').classList.add('fin0');setTimeout(()=>{if(r!==run)return;if(code0.on&&t.value==='444444'){shut2();invited=expired=true;clearTimeout(due);at='main';put9();return a.show('isle')}
  tie0(t.value,()=>{if(code0.on)return col===HERCOL?same1():(shut2(),link1(true));a.S.photos=past();a.save();a.draw();jus.reset(lack&2?[]:HERS());mail1();toast(HER+'의 초대를 찾았어요')})},620)}}
 if(t.id==='obcode'){t.value=t.value.replace(/\D/g,'').slice(0,6);cells();if(t.value.length===6){const r=run;t.blur();clearInterval(clock);onb.querySelector('.cd').classList.add('fin0');setTimeout(()=>{if(r===run)out?login9():next()},520)}}});
document.addEventListener('focusin',e=>{if(/^ob(code|inv)$/.test(e.target.id))cells()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&/^(obmail|obname)$/.test(e.target.id)){e.preventDefault();if(e.target.id==='obmail'&&okmail(mail))acts.ob_send();else e.target.blur()}});

// ---------- A week, a month, a year: two fingertips show where to press, and the hand does the rest
// At a computer it is the wheel. What was last used tells; before that, whether there is a mouse and no touch screen, since some phones claim to have a mouse.
let mouse=null;for(const k of['pointerdown','pointermove'])document.addEventListener(k,e=>{mouse=e.pointerType==='mouse'},{capture:true,passive:true});
const FINE=()=>mouse??(matchMedia('(hover:hover) and (pointer:fine)').matches&&!navigator.maxTouchPoints),
ASK=(m,f)=>({1:f?['마우스 휠을 아래로 굴려보세요','맨 위 날짜를 눌러도<br>한 달이 펼쳐져요.']:['두 손가락으로 오므려보세요','맨 위 날짜를 눌러도<br>한 달이 펼쳐져요.'],m:f?['좋아요! 한 번 더 굴려보세요','날짜를 한 번 더 눌러도<br>1년이 펼쳐져요.']:['좋아요! 한 번 더 오므려보세요','날짜를 한 번 더 눌러도<br>1년이 펼쳐져요.'],
 y:['하루 한 장이 모이면 이렇게 돼요','빈 날을 채운 건 예시 사진이에요.']})[m];
async function pinch(){
 const r=run,mine=()=>r===run,T=today(),S=a.S,keep=S.photos.slice(),P=['o0','o1','o3','o4','o5','o6','o7','o8','d0','d1','d2','d3','d5'];
 obc.hidden=true;stay0();phone.classList.add('obn');a.today0();a.show('log');a.draw();
 let z=7;const rnd=()=>(z=(z*1103515245+12345)%2147483648)/2147483648,egs=[];for(let i=1;i<365;i++){const k=plus(T,-i),v=rnd(),add=by=>egs.push({id:'eg'+i+by,d:k,by,src:'img/'+P[Math.floor(rnd()*P.length)]+'.webp',t:'12:00',cap:'',eg:1});if(i<7||v<.56)add('me');if(i>6&&(v<.3||v>.56&&v<.8))add('you')}
 const since=S.since,app=$('#app'),from=[T.slice(0,8)+'01',plus(T,-6)].sort()[0];OB.year9={};for(let i=1;i<366;i++){const v=rnd(),l=[];if(v<.6)l.push({by:'me'});if(v<.3||v>.6&&v<.84)l.push({by:'you'});if(l.length)OB.year9[plus(T,i)]=l}S.since=from;let last=0,said='',how=null,f=null;
 const touch=()=>{last=performance.now();if(f)f.classList.remove('on')},
 // A tap would lead elsewhere; only the title answers, which does the same for a hand that cannot pinch, and once the year is reached not even that.
 tap=e=>{if(e.target.closest?.('#app')&&(a.mode==='y'||!e.target.closest('[data-do=step9]'))){e.stopPropagation();e.preventDefault()}},ev=['touchstart','touchmove','wheel'];
 for(const k of ev)app.addEventListener(k,touch,{passive:true});document.addEventListener('click',tap,true);
 pinch.end=()=>{if(!pinch.end)return;pinch.end=null;OB.wheel=false;OB.year9=null;for(const k of ev)app.removeEventListener(k,touch);document.removeEventListener('click',tap,true);a.zm?.end(true);S.photos=S.photos.filter(p=>!p.eg);S.since=since;$('.fg0')?.remove();a.today0();a.draw()};
 OB.wheel=true;await wait(250);
 for(const p of egs.filter(p=>p.d>plus(T,-7))){if(!mine())return;S.photos=[...S.photos,p];a.draw();const c=$('#flow [data-k="'+p.d+'"]');if(c&&!still)c.animate([{transform:'scale(.4)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.7},{transform:'none'}],{duration:300,easing:'ease-out'});await wait(90)}
 if(!mine())return;S.photos=[...keep,...egs.filter(p=>p.d>=from)];a.draw();
 f=document.createElement('div');f.className='fg0';f.setAttribute('aria-hidden','true');f.innerHTML='<i></i><i></i>';phone.append(f);
 while(mine()){
  const m=a.mode,fine=FINE();
  if(!a.zm&&(m!==said||fine!==how)&&/^[1my]$/.test(m)){how=fine;f.classList.toggle('ms0',fine);const up=m!==said&&(m==='m'&&said==='1'||m==='y');said=m;last=performance.now()-900;if(up)navigator.vibrate?.(14);
   if(up&&m==='m'&&!still)$('#track')?.children[1]?.querySelectorAll('.r').forEach((e,i)=>e.animate([{transform:'scale(.6)'},{transform:'scale(1.1)',offset:.6},{transform:'none'}],{duration:300,delay:i*18,easing:'ease-out',fill:'backwards'}));
   cap(...ASK(m,fine),m==='y'?big('ob_next','다음'):'<span aria-label="4개 중 2번째"><i></i><i class="on"></i><i></i><i></i></span>',m==='y'?'':'gd0')}
  // The fingertips step aside while the hand is at work, and come back when nothing happens. One pinch and one tap on the date take turns, since either will do.
  const w=performance.now()-last-1300,q=w%4500,tp=q>=2450,e=$('#app .hd [data-do=step9]');if(w>=0&&f.classList.contains('tp1')!==(tp&&!!e)&&!f.classList.contains('on')){f.classList.toggle('tp1',tp&&!!e);if(tp&&e){const o=phone.getBoundingClientRect(),c=e.getBoundingClientRect();f.style.setProperty('--x',c.right-o.left-5-o.width/2+'px');f.style.setProperty('--y',c.top-o.top+c.height/2+9-o.height*.39+'px')}await wait(20)}
  const on=m!=='y'&&!a.zm&&w>=0&&(tp?q<4100:q<2050)&&f.classList.contains('tp1')===(tp&&!!e);if(on&&!f.classList.contains('on'))f.getAnimations?.({subtree:true}).forEach(x=>{if(x.animationName){x.currentTime=0;x.play()}});f.classList.toggle('on',on);await wait(120)
 }
}

// ---------- The camera and the sheet belong to the app; what follows them does not
// Whoever leaves the camera or the sheet has put it off, and goes on without being asked again.
const heard=()=>{
 OB.uncam=()=>{OB.uncam=OB.sent=null;const r=run;if(at==='cut')setTimeout(()=>r===run&&next(),still?0:420)};
 OB.sent=()=>{const r=run;OB.sent=OB.uncam=null;shot=true;setTimeout(()=>{const on=()=>r===run&&next();if(r===run&&!a.duo1(on))on()},K==='A'?150:900)}};
function camera(){off0();obc.hidden=true;a.today0();a.show('log');heard();a.shoot()}
// The first thing put in the bundle gets no notice of its own: the next hint says it, so that the two never lie over each other.
let put0=false;
// Nothing is being shown or asked.
OB.free=()=>at==='main'&&!lit&&onb.hidden;
OB.kept=()=>{if(at!=='keep')return false;kept=put0=true;const r=run;setTimeout(()=>{if(r===run)next();put0=false},still?0:900);return true};
// Inside the trial the light goes to the AI button once a photo is there, and to the last button once the words are.
let part='';const inpal=(d,h,p)=>guide({host:pal,q:'#pal .sf [data-do='+d+']',n:3,h,p,hit(b){unlit();acts[d](b||pal.querySelector('.sf [data-do='+d+']'))}});
OB.trial=s=>{if(s===part)return;part=s;if(lit?.host)unlit();if(at!=='keep')return;const r=run,then=(ms,f)=>setTimeout(()=>{if(r===run&&part===s&&pal.open&&!lit)f()},still?0:ms);
 if(s==='ai')then(520,()=>inpal('jai','이제 AI가 대신 적어줘요','사진을 보고 제목, 카테고리, 메모를<br>채워요. 버튼을 눌러보세요.'));
 if(s==='done')then(1900,()=>inpal('jsave','제목부터 메모까지 채웠어요','나중에 언제든 고칠 수 있어요.<br>담기를 눌러 저장해 보세요.'))};
pal.addEventListener('close',()=>setTimeout(()=>{if(pal.open||$('#pal2').open)return;if(lit?.host)unlit();if(at==='keep'&&!kept&&!lit&&a.tab==='jus')return next();if(at==='plan'&&!phone.classList.contains('went'))ready1()},80));

// ---------- Inviting, and being joined
// The link opens this very page with the code filled in.
const URL0=location.origin+location.pathname+'?i=7K2Q9D',sent0=()=>{invited=true;expired=false;if(a.tab==='isle')OB.fogged()};
// There is no one at the other end of this demo, so the partner says yes by herself a few seconds later, and the island opens. Nothing is pulled away from under a sheet, the camera or a page.
let due=0;const free=()=>!pal.open&&!$('#pal2').open&&!$('#day').open&&onb.hidden&&!$('#shot').classList.contains('on'),when=(ms,ok,f)=>{clearTimeout(due);due=setTimeout(function t(){if(!ok())return;if(!free()||document.hidden)return void(due=setTimeout(t,400));f()},ms)},
accept=()=>when(3400,()=>K==='A'&&invited&&!expired&&!linked,()=>link1()),
// Whoever is looking at the fog sees it lift; anyone elsewhere finds a dot on the menu instead.
open9=()=>when(650,()=>linked&&!opened&&!live&&a.tab==='isle',()=>OB.opening());
// both: she had begun alone as well, so each day keeps what either of us put there.
function link1(both=false){
 if(K!=='A'||linked)return;linked=true;if(both===true){a.S.col.you=HERCOL;a.tint();const l=past().filter(p=>p.d<today());a.S.photos.push(...l);if(l.length&&a.S.since>l[0].d)a.S.since=l[0].d;if(!(lack&2))jus.join(HERS().slice(0,2))}OB.solo=false;a.NAME=HER;a.save();unlit();at='main';put9();a.draw();jus.draw();if(a.tab==='isle')OB.fogged();dot();open9();
 const e=document.createElement('button');e.className='bn0';e.innerHTML='<i>'+LOGO+'</i><span><b>'+HER+'와 연결됐어요</b>'+(both===true&&lack!==3?'둘이 남긴 기록을 합쳤어요':'둘의 섬이 열려요')+'</span>';e.onclick=()=>{e.remove();if(a.tab!=='isle')$('#nav [data-t=isle]').click()};phone.append(e);if(!still)e.animate([{transform:'translateY(-130%)'},{transform:'none'}],{duration:460,easing:'cubic-bezier(.2,.9,.25,1)'});
 setTimeout(()=>{if(!e.isConnected)return;if(still)return e.remove();e.animate([{transform:'none'},{transform:'translateY(-130%)'}],{duration:300,easing:'ease-in',fill:'forwards'}).onfinish=()=>e.remove()},4600);
 setTimeout(()=>{if(lack&5||a.of(today()).some(p=>p.by==='you'))return;a.theirs(0);a.save();if(a.tab==='log')a.draw()},3200)
}
const dot=()=>{$('#nav [data-t=isle]').classList.toggle('new0',linked&&!opened);phone.classList.toggle('obs',!opened)};

// ---------- The island before both are here: only its outline, through the fog
const FOG='<div class="fog" aria-hidden="true">'+'<i></i>'.repeat(6)+'</div>';
OB.closed=()=>!live&&!opened;
// The island may already be in sight without being ours: until it has its name and flag, the settings are those of before.
OB.before=()=>!opened;
// While the first steps are being shown, nothing else asks to be looked at. After them a cookie shows on the menu, also before the island opens.
OB.early=()=>at!=='main';
OB.opening=()=>{if(!linked||opened||live)return false;go('fog');return true};
OB.fogged=()=>{$('.fogp')?.remove();const e=document.createElement('div');e.className='fogp';e.innerHTML='<div class="im"></div>'+FOG+'<div class="tl"><button data-do="set" aria-label="설정">'+icon('Settings',22)+'</button></div><div class="tx"><h2>'+(linked?'둘의 섬을 열어볼까요?':'둘의 섬, 곧 열려요')+'</h2><p>'+(linked?HER+'와 연결됐어요.<br>이제 둘만의 섬을 만들 수 있어요.':expired?'보낸 초대의 기간이 지났어요.<br>새 링크를 만들어 다시 보내주세요.':invited?'초대를 보냈어요. 상대가 수락하면<br>둘만의 섬을 만들 수 있어요.':'상대가 초대를 수락하면<br>둘만의 섬을 만들 수 있어요.')+'</p><div class="iv0">'+(linked?big('ob_open','둘의 섬 열기'):big('ob_inv0',expired?'새 초대 링크 만들기':invited?'초대 다시 보내기':'상대방 초대하기')+txt('ob_code2','받은 초대 코드 넣기'))+'</div></div>';$('#isle').append(e)};
const inv0=()=>{const n=a.of(today()).filter(x=>x.by==='me').length,j=jus.items.length;sheet('<h2 id="palt">'+(expired?'새 초대 링크 만들기':invited?'초대 다시 보내기':'상대방 초대하기')+'</h2><p style="margin:4px 0 14px">연결되면 지금까지 남긴 것을 함께 볼 수 있어요.</p><div class="gr sh0"><div class="rw"><i>'+a.logIcon(21)+'</i><span>섬 일지 사진</span><b>'+(n?n+'장':'아직 없어요')+'</b></div><div class="rw"><i>'+icon('Bundle',21)+'</i><span>주섬주섬</span><b>'+(j?j+'개':'아직 없어요')+'</b></div></div><p class="hint">초대 링크에는 사진이 들어가지 않아요. 한 번만 쓸 수 있어요.</p><button class="ok pri" data-do="ob_kakao">'+icon('MessageCircle',21)+'카카오톡으로</button><button class="del gray" data-do="ob_copy">'+icon('Link',19)+'링크 복사</button>')};

// ---------- Opening the island, once for each of us
const tidy=()=>{for(const q of['.fogp','#isle>.fog','.tt0','.bn0','.fg0','.wl0'])document.querySelectorAll(q).forEach(e=>e.remove());obc.hidden=true;phone.classList.remove('went','tip1','gear1');if(pinch.end)pinch.end()};
// The island itself, with its buttons and its menu put away.
function isle0(v){off0();live=true;OB.quiet=true;a.S.at3=Date.now();a.S.fell=2;phone.classList.remove('obn');phone.classList.add('obi');$('#isle').classList.remove('shut0');$('.fogp')?.remove();a.deco=false;OB.dress=false;Walk.veil(v);if(a.tab!=='isle')a.show('isle');else a.isle()}
function open1(){
 // The word that they are joined stays up while the fog lifts, so nobody has to wait to read it.
 const r=run,n=$('.bn0');tidy();if(n)phone.append(n);isle0({folk:[true,true],flag:true,t:0});const i=$('#isle');i.insertAdjacentHTML('beforeend',FOG);const f=i.querySelector('.fog');const v=Walk.view,T=still?1:2700;v.zoom=.62;
 setTimeout(()=>{if(r!==run)return;f.classList.add('go');const t0=performance.now(),z=now=>{if(r!==run)return;const u=Math.min(1,(now-t0)/T);v.zoom=.62+.62*(1-(1-u)**3);if(u<1)requestAnimationFrame(z);else{f.remove();ready1()}};requestAnimationFrame(z)},still?0:200)
}
const ready1=()=>{at='fog';phone.classList.add('gear1');cap(K==='A'?'둘의 섬을 만들어볼까요?':HER+'가 먼저 만든 섬이에요',K==='A'?'이름을 짓고 깃발을 고르면 섬이 열려요.':'이름과 깃발을 보고 내 돌멩이를 만나러 가요.',low('ob_main','나중에')+big('ob_plan',K==='A'?'섬 만들기':'우리 섬 보기'))};
// How the days together are called is left open until something is picked; whoever picks nothing gets the plain words.
const way0=()=>a.S.wy9==='own'?a.S.own9.trim():a.S.wy9||'표류',wayed=()=>!!a.S.wyp&&(a.S.wy9!=='own'||!!(a.S.own9||'').trim());
function plan1(){
 const S=a.S;if(a.tab!=='isle'||!live)isle0({folk:[true,true],flag:true,t:0});phone.classList.remove('went');obc.hidden=true;if(!dated){dated=true;if(S.since>=plus(today(),-9)){if(K==='B')S.since=plus(today(),-484);else S.nod=1;a.save()}}
 const row=(t,b)=>'<div class="rw"><span>'+t+'</span><b class="pl9">'+b+'</b></div>',flag=s=>"<i style='background-image:"+blend(SHAPES.find(x=>x[0]===s)[2])+"'></i>";
 if(K==='B')return sheet('<h2 id="palt">우리 섬</h2><p style="margin:4px 0 14px">'+HER+'가 정해둔 거예요.</p><div class="gr is0">'+row('섬 이름',esc(a.isle9()))+row('함께한 날',nth(today())+'일째')+row('우리 깃발',flag(S.shape))+'</div><p class="hint">섬 이름과 깃발, 기념일은 언제든 바꿀 수 있어요.</p><button class="ok pri" data-do="ob_stone">내 돌멩이 만나러 가기</button>');
 form1(false);
}
// The day we met is not guessed: it is left to be picked, and without it there is nothing to count from. The same sheet makes the island and changes it later. Closed without saving, a change is taken back.
const kept1=()=>{if(!wayed())a.S.wy9='함께한 지';edit1=null;if(a.S.rid&&a.S.rid.d!==a.S.since)delete a.S.rid;a.save();a.set9();a.tint();a.draw();a.isle()};
// What waits for whoever holds this phone: the other's question about the photos before the first day, or their answer. Closed without a word, it is asked again next time.
OB.asked=()=>setTimeout(function f(){const S=a.S,q=S.rid;if(!q||q.to!==!!S.flip||at!=='main'||!phone.classList.contains('in'))return;if(pal.open||phone.classList.contains('cam'))return setTimeout(f,900);
 if(!q.d){delete S.rid;a.save();return toast(q.n?a.jo('이','가')+' 동의해서 사진 '+q.n+'장을 지웠어요':a.jo('이','가')+' 사진을 그대로 두고 싶대요')}
 const n=S.photos.filter(p=>p.d<q.d).length;if(!n){delete S.rid;return a.save()}
 sheet('<h2 id="palt">처음 만난 날 전에 남긴<br>사진 '+n+'장을 지울까요?</h2><p style="margin-top:6px">'+esc(a.jo('이','가'))+' 처음 만난 날을 '+ymd(q.d).replace(/ \(.\)/,'')+'로 바꿨어요.<br>지우면 둘 다 볼 수 없고, 되돌릴 수 없어요.</p><button class="ok pri" data-do="ob_no">그대로 두기</button><button class="del" data-do="ob_yes">사진 지우기</button>')},still?60:1300);
let edit1=null;const KEEP1=['nm9','wy9','own9','wyp','shape','since','nod'];
OB.edit=()=>{const S=a.S;edit1=Object.fromEntries(KEEP1.map(k=>[k,S[k]]));S.wyp=1;form1(true);
 // The sheet lies over the settings and goes without a word of its own, so its going is watched for.
 const id=setInterval(()=>{if(pal.out||pal.open&&pal.querySelector('.is2,[data-do=jleave],[data-do=ob_rid]'))return;clearInterval(id);if(!edit1)return;for(const k of KEEP1)if(edit1[k]===undefined)delete S[k];else S[k]=edit1[k];edit1=null;a.tint();a.set9();a.isle()},120)};
function form1(ed){
 const S=a.S,flag=s=>"<i style='background-image:"+blend(SHAPES.find(x=>x[0]===s)[2])+"'></i>";
 // Laid out as a promise is: the name large on a line of its own, the rest a row each. What is seldom changed opens only when its row is pressed.
 const more=(r,l,v)=>'<button class="rw" data-do="ob_row" data-r="'+r+'" aria-expanded="false"><span>'+l+'</span><b class="pl9'+(v==='고르기'?' q':'')+'">'+v+'</b></button>',fold=(r,b)=>'<div class="fo0" data-r="'+r+'" inert><div>'+b+'</div></div>';
 sheet('<h2 id="palt">'+(ed?'우리 섬 수정하기':'우리 섬 정하기')+'</h2><div class="pf is2"><div class="nmw"><input class="ttl9" id="nm9" enterkeyhint="done" autocomplete="off" aria-label="섬 이름" placeholder="섬 이름을 지어주세요" value="'+esc(S.nm9||'')+'"><small hidden></small><button data-do="any9">추천</button></div><div class="gr"><label class="rw"><span>처음 만난 날</span><b class="pl9'+(S.nod?' q':'')+'" id="snt">'+(S.nod?'고르기':ymd(S.since))+'</b><input type="date" id="since" aria-label="처음 만난 날 고르기" max="'+today()+'" value="'+(S.nod?'':S.since)+'"></label>'
  +more('way','함께한 날을 부르는 말',wayed()?esc(way0()):'고르기')+fold('way','<div class="ways9"><div>'+a.WAYS9.map(w=>'<button data-do="way9" data-v="'+w+'" aria-pressed="'+(wayed()&&S.wy9===w)+'">'+w+'</button>').join('')+'<label class="own9'+(S.wy9==='own'?' on':'')+'"><span><i>'+(esc(S.own9||'')||'직접 쓰기')+'</i><input id="own9" enterkeyhint="done" autocomplete="off" aria-label="함께한 날을 부르는 말 직접 쓰기" placeholder="직접 쓰기" value="'+esc(S.own9||'')+'"></span></label></div></div>')
  +'<div class="rw fl2"><span>우리 깃발</span></div><div class="fo0 on"><div><div class="ss" role="radiogroup" aria-label="깃발 모양">'+SHAPES.map(([k,t])=>'<button role="radio" data-do="ob_flag" data-k="'+k+'" aria-checked="'+(S.shape===k)+'" aria-label="'+t+'">'+flag(k)+'</button>').join('')+'</div></div></div>'
  +'</div></div>'+(ed?'<button class="ok pri" data-do="ob_edit">저장</button>':'<p class="hint">나중에 언제든 바꿀 수 있어요.</p><button class="ok pri" data-do="ob_stone">이 섬으로 할게요</button>'));
}
document.addEventListener('change',e=>{if(e.target.id!=='since'||!pal.querySelector('.is2'))return;if(!e.target.value)return;a.S.since=e.target.value;delete a.S.nod;said2()});
// The rows show what was picked in what they open.
const said2=()=>{const w=pal.querySelector('.is2 [data-r=way] .pl9');if(!w)return;const on=wayed();w.textContent=on?way0():'고르기';w.classList.toggle('q',!on);if(!on)pal.querySelectorAll('.is2 .ways9 button').forEach(x=>x.setAttribute('aria-pressed',false))};
for(const k of['click','input','focusin'])document.addEventListener(k,e=>{if(!pal.querySelector('.is2'))return;if(k==='input'?e.target.id==='own9':e.target.closest?.('.is2 .ways9 button'))a.S.wyp=1;setTimeout(said2)});
function stone1(){
 phone.classList.add('went');pal.hard();isle0({folk:[false,true],flag:true,t:0});const r=run;a.save();a.open3();Object.assign(a.ed3,{wear:true,who:'me'});a.deco=true;OB.dress=true;a.isle();setTimeout(()=>r===run&&Walk.jump(),1300)
}
async function land1(){
 const r=run,ok=()=>r===run;phone.classList.add('went');if(a.ed3)a.done3();isle0({folk:[true,true],flag:true,t:0});a.save();await wait(still?50:900);if(!ok())return;
 Walk.veil({folk:[false,false]});if(!still)Island.drop(200,a.thud3);await wait(still?50:300);for(let i=0;i<120&&Island.falling()&&Walk.view&&ok();i++)await wait(100);if(!ok())return;Walk.plant();await wait(still?50:430);if(!ok())return;Walk.puff();a.thud3([-99,-99]);Island.greet(true,true);
 const e=document.createElement('div');e.className='tt0';e.setAttribute('role','status');const n=a.isle9(),c=n.charCodeAt(n.length-1)-44032;e.innerHTML='<b>'+esc(n+(c>=0&&c%28?'이':'가'))+' 열렸어요!</b><span>'+esc(a.stay9())+'</span>';phone.append(e);if(!still)e.animate([{opacity:0,transform:'translateY(14px) scale(.94)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.9,.25,1.2)'});
 await wait(3000);if(ok())go('tips')
}
// Three things on the island, lit like everywhere else: each waits until it is touched itself. The first cookie is really picked up.
async function tips1(){
 const r=run,ok=()=>r===run;tidy();tipping=1;if(a.ed3)a.done3();if(!live||a.tab!=='isle'){isle0({folk:[false,false],flag:false,t:0})}else a.isle();
 Walk.veil({folk:[false,false],flag:false});opened=true;live=false;put9();phone.classList.remove('obi','went','obn');phone.classList.add('tip1');dot();a.save();const P=Play.gift();await wait(800);if(!ok())return;
 const step=o=>new Promise(f=>guide({of:3,...o,off(){f(1)},hit(){unlit();f()}})),end=()=>{phone.classList.remove('tip1');tipping=0;at='main';OB.quiet=false;put9()},had=a.soras,round=(x,y,s)=>({left:x-s/2,top:y-s/2,width:s,height:s}),
 inner=q=>$('#play9').shadowRoot?.querySelector(q),mid=(e,s)=>{const b=e?.getBoundingClientRect();return b?.width?round(b.left+b.width/2,b.top+b.height/2,Math.max(s,b.width,b.height)):null};
 for(let i=0;i<2&&a.soras<=had;i++){
  const no=await step({n:1,skip:'건너뛰기',h:'첫 모래쿠키가 도착했어요!',p:'사진을 남기면 하나씩 생겨요.<br>쿠키를 눌러 주워보세요.',spot:()=>{const p=Walk.at(...P,.15),o=phone.getBoundingClientRect();return p?round(o.left+p[0],o.top+p[1],54):round(o.left+o.width/2,o.top+o.height/2,54)}});
  // The light goes out so the walk to the cookie can be watched.
  if(!ok())return;if(no)return end();Walk.goto(...P);for(let n=0;n<120&&a.soras<=had;n++){await wait(100);if(!ok())return}
 }
 await wait(1400);if(!ok())return;phone.classList.remove('tip1');await wait(250);
 if(await step({n:2,ok:'다음',skip:'건너뛰기',h:'모래쿠키로 꾸며보세요',p:'모은 쿠키로 섬과 내 돌멩이를<br>꾸밀 수 있어요.',spot:()=>mid($('#hud3 .dc9'),50)}))return ok()&&end();if(!ok())return;await wait(350);
 await step({n:3,ok:'확인',h:'심심할 땐 같이 놀아요',p:'이 버튼이 보이는 곳을 누르면<br>둘이 놀 수 있어요.',spot:()=>mid(inner('#tag-basket'),44)});if(!ok())return;
 await wait(300);if(ok())end()
}

// Someone who began alone keeps everything they have; the code only joins the two.
// Both began alone, so both may wear one colour. Whoever types the code picks again; nothing is joined until then.
const same1=()=>{clash=true;a.S.col={me:col,you:HERCOL};a.tint();page({k:'me',cls:'np',back:'ob_uncode2',h:'둘이 같은 색을<br>골랐어요',p:HER+'도 이 색을 쓰고 있어요. 내 색을 바꿔주세요.<br>지금까지 올린 날도 새 색으로 바뀌어요.',body:pick0(true),foot:big('ob_col2','이 색으로 연결하기',' disabled')})},
shut2=()=>{code0.on=false;off0();phone.classList.remove('obn')};

// ---------- What the buttons do
Object.assign(acts,{
 ob_mail(){run++;mail1()},ob_send(){if(out){run++;return code1()}$('#obmail').blur();terms1()},// An iPhone brings up the keyboard only for a field taken hold of within the very tap. So the sheet is gone at once, and only its shade fades.
 ob_agree(){run++;pal.hard();code1();if(still||!onb.animate)return;const s=document.createElement('i');s.style.cssText='position:absolute;inset:0;z-index:60;background:#14161a99;pointer-events:none';phone.append(s);s.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out',fill:'forwards'}).onfinish=()=>s.remove();onb.querySelector('main').animate([{transform:'translateY(18px)'},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.9,.25,1)'})},ob_again(){code1.again()},ob_uncode(){calm=true;begin('A')},
 ob_ok(b){const n=+b.dataset.n;agree[n]=agree[n]?0:1;ticks()},ob_see(b){pal.over(()=>sheet('<h2 id="palt">'+TERMS[+b.dataset.n][0].replace(' 동의','')+'</h2><p style="margin:8px 0 6px">약관 내용은 출시 전에 정해서 여기에 넣어요.</p><button class="ok pri" data-do="shutpal">확인</button>'),()=>{const w=agree;terms1();agree=w;ticks()})},
 ob_code2(){run++;code0(true)},ob_uncode2(){run++;if(clash){clash=false;col=HERCOL;a.S.col={me:col,you:'#ff8f7a'};a.tint();a.draw()}shut2()},ob_open(){OB.opening()},ob_col2(){run++;clash=false;shut2();link1(true)},
 ob_tie(){const f=tie9;if(!f)return;tie9=null;pal.close();setTimeout(f,still?0:260)},
 ob_code1(){begin('B')},
 // For showing the app: as if she had joined and the island were made, with everything of mine kept.
 ob_skip(){const S=a.S;delete S.nod;clearTimeout(due);invited=linked=opened=learned=dated=true;expired=live=false;at='main';OB.solo=false;a.NAME=HER;if(S.since>=plus(today(),-9))S.since=plus(today(),-484);S.fell=2;S.at3=Date.now();a.save();put9();try{localStorage.setItem(SEEN,JSON.stringify({tab:'isle',home:false}))}catch{}setTimeout(()=>location.reload(),350)},
 ob_back(){calm=K==='A';at==='me'?go(FLOW[K][0]):(run++,STEP[FLOW[K][0]]())},
 ob_col(b){if(b.getAttribute('aria-disabled'))return toast(HER+'가 이미 고른 색이에요');col=b.dataset.c;const c=a.S.col;c.me=col;if(clash)onb.querySelector('[data-do=ob_col2]').disabled=false;else if(K==='A')c.you=col==='#ffc94d'?'#ff8f7a':'#ffc94d';a.tint();onb.querySelectorAll('.cs0 button').forEach(x=>{const on=x===b;x.setAttribute('aria-checked',on);if(!x.getAttribute('aria-disabled'))x.innerHTML=on?icon('Check',22):''})},
 ob_me(b){(a.S.alt??={}).name=nick();if(K==='B')linked=true;OB.solo=!linked;a.save();hello(b)},ob_next(){tidy();if(at==='pinch'){learned=true;if(back1){back1=false;return go('main')}}next()},
 ob_shoot:camera,
 ob_kakao(){sent0();pal.close();toast('데모라 카카오톡은 열리지 않아요');if(at==='ask')at='main';put9();accept()},
 async ob_copy(){sent0();let ok=true;try{await navigator.clipboard.writeText(URL0)}catch{ok=false}pal.close();toast(ok?'초대 링크를 복사했어요':'초대 링크를 만들었어요');if(at==='ask')at='main';put9();accept()},
 ob_main(){go('main')},ob_inv0:inv0,ob_plan(){go('plan')},ob_flag(b){a.S.shape=b.dataset.k;a.tint();b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',x===b))},ob_row(b){const on=b.getAttribute('aria-expanded')!=='true';pal.querySelectorAll('.is2 button.rw').forEach(x=>{const o=on&&x===b,f=x.nextElementSibling;x.setAttribute('aria-expanded',o);f.classList.toggle('on',o);f.inert=!o})},ob_edit(){
  // Moved later, the first day leaves photos behind it. They stay unless they are told to go.
  const S=a.S,o=S.photos.filter(p=>p.d<S.since),you=o.some(p=>p.by==='you');
  if(edit1&&S.since>edit1.since&&o.length)return pal.ask(()=>sheet('<h2 id="palt">처음 만난 날 전에 남긴<br>사진 '+o.length+'장이 있어요</h2><p style="margin-top:6px">'+(you?esc(a.NAME)+' 사진이 있는 날은 동의를 받고 지워요.<br>':'')+'지우면 되돌릴 수 없어요.</p><button class="ok pri" data-do="ob_keep">그대로 두기</button><button class="del" data-do="ob_rid">사진 지우기</button>'));
  kept1();pal.close()},
 ob_keep(){kept1();pal.away()},
 // Days only I kept go at once. A day with a photo of the other's waits for a yes from their phone, which is asked once for all of them.
 ob_rid(){const S=a.S,d=S.since,hers=new Set(S.photos.filter(p=>p.by==='you'&&p.d<d).map(p=>p.d)),n=S.photos.length;S.photos=S.photos.filter(p=>p.d>=d||hers.has(p.d));const c=n-S.photos.length;kept1();if(hers.size){S.rid={to:!S.flip,d};a.save()}pal.away();toast(!hers.size?'사진 '+c+'장을 지웠어요':(c?'사진 '+c+'장을 지우고 ':'')+a.NAME+'에게 물어볼게요')},
 ob_yes(){const S=a.S,d=S.rid?.d,n=S.photos.length;if(!d)return pal.away();S.photos=S.photos.filter(p=>p.d>=d);const c=n-S.photos.length;S.rid={to:!S.flip,n:c};a.save();pal.away();a.draw();toast('사진 '+c+'장을 지웠어요')},
 ob_no(){const S=a.S;S.rid={to:!S.flip,n:0};a.save();pal.away()},ob_stone(){const d0=$('#since');if(K==='A'&&d0&&!d0.value){a.tell9('처음 만난 날을 골라주세요');const w=d0.closest('.rw');if(!still)w.animate?.([0,-5,5,-3,3,0].map(x=>({transform:'translateX('+x+'px)'})),{duration:360});try{d0.showPicker()}catch{d0.focus()}return}if(!wayed()&&K==='A')a.S.wy9='함께한 지';if($('#since')?.value)a.S.since=$('#since').value;phone.classList.add('went');pal.close();const r=run;setTimeout(()=>r===run&&go('stone'),still?0:260)},obdone(){go('land')}
});
resume();
// Shared from another app, which only Android offers to a page kept on the home screen: it opens in the sheet for adding, ready to be kept.
{const q=new URLSearchParams(location.search),s=[...new Set(['title','text','url'].map(k=>(q.get(k)||'').trim()).filter(Boolean))].join('\n').slice(0,2000);if(s){history.replaceState(null,'',location.pathname);if(at==='main')setTimeout(()=>{acts.enter?.();a.show('jus');jus.take(s)},still?0:500)}}

};
