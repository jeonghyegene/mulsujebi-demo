// What the bundle is for, shown once on a page of its own: something found is shared and lies in the list, and so does everything else.
// It lives apart from the app's styles. `done` is told whether it was seen (true) or passed over (false).
const JusIntro=({phone,me,her,who,gram,still,done})=>{
const host=document.createElement('div');host.id='jin';host.setAttribute('role','dialog');host.setAttribute('aria-label','주섬주섬 소개');host.style.cssText='position:absolute;inset:0;z-index:56;--m:'+me;
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>*{box-sizing:border-box;margin:0}:host{color:#22252a;font:16px/1.45 Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;letter-spacing:-.025em;word-break:keep-all}button{border:0;font:inherit;letter-spacing:inherit;color:inherit;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2px solid #22252a;outline-offset:3px}h2{outline:0}#ph{position:absolute;inset:0;background:#fff;overflow:hidden;isolation:isolate}
/* The app's own list */
#ui{position:absolute;inset:0;padding:16px 18px;z-index:1}.hd{display:flex;align-items:center;height:42px}.hd h1{flex:1;font-size:24px;font-weight:720;letter-spacing:-.045em}.hd>svg{width:22px;margin:0 10px}svg.s{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.v{display:grid;grid-template-columns:1fr 1fr;width:84px;height:40px;margin-left:5px;padding:3px;border-radius:21px;background:#eff0f2;color:#8995a0}.v span{display:grid;place-items:center;border-radius:18px}.v span+span{background:#fff;color:#22252a;box-shadow:0 1px 4px #14161a1f}.v svg{width:18px}
.ch{display:flex;gap:7px;margin:14px -18px 0 0;overflow:hidden}.ch span{flex:none;height:40px;padding:0 14px;border-radius:20px;background:#f4f5f6;color:#8995a0;font-size:15px;font-weight:600;line-height:40px}.ch span:first-child{background:#dfe2e6;color:#22252a}
.dy{margin:20px 2px -3px;font-size:14.5px;line-height:20px;font-weight:650;letter-spacing:-.03em;color:#59636c}
.r{display:flex;align-items:flex-start;gap:14px;padding:15px 2px 16px;}.r>div:first-child{flex:1;min-width:0}.w{position:relative;overflow:hidden}.w::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:#eceef0}.r{min-height:107px;position:relative}.r b{display:block;font-size:17px;line-height:24px;font-weight:680;letter-spacing:-.035em;margin-bottom:3px}.r .m{display:flex;align-items:center;gap:6px;font-size:13.5px;line-height:20px;color:#59636c;white-space:nowrap}.m i{width:8px;height:8px;border-radius:50%}.m em{font-style:normal;font-weight:650;color:#3f474e;margin-right:3px}.m svg{width:14px;margin-right:-1px}.r p{margin-top:5px;font-size:14.5px;line-height:21px;color:#3f474e}
.jgm{display:inline-block;width:17px;height:17px;margin-right:6px;vertical-align:-2.5px;color:#e1306c}.th{position:relative;flex:none;width:76px;height:76px;border-radius:18px;overflow:hidden}.th img{display:block;width:100%;height:100%;object-fit:cover}.th .pl{scale:.68}.pl{position:absolute;left:50%;top:50%;width:38px;height:38px;margin:-19px;border-radius:50%;background:#ffffffeb;display:grid;place-items:center}.pl svg{width:16px;margin-left:3px;fill:#22252a}.th{background:none}
/* What it is, before it says what is in it */
.k{position:absolute;right:2px;top:15px;width:76px;height:76px;border-radius:18px;display:grid;place-items:center;background:var(--b);color:var(--f)}.k svg{width:28px;height:28px;margin:0}.k .jgm{color:inherit}
.n{position:absolute;left:2px;top:15px;height:76px;display:flex;align-items:center;font-size:19px;font-weight:700;letter-spacing:-.04em}
/* Something just found, and the way to share it */
.z{position:absolute;left:50%;top:clamp(20px,9.5%,76px);width:204px;height:272px;margin-left:-102px;z-index:4;overflow:hidden;opacity:0;border-radius:32px;color:#fff;pointer-events:none}.z>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:38% 50%}.z>div{position:absolute;inset:0;background:linear-gradient(#0000 60%,#0007)}.z .go1{position:absolute;right:16px;bottom:16px;width:28px;height:28px}.z p{position:absolute;left:17px;bottom:18px;font-size:15px;line-height:22px;font-weight:650}
.y{position:absolute;left:50%;top:calc(clamp(20px,9.5%,76px) + 290px);width:232px;margin-left:-116px;z-index:5;display:grid;grid-template-columns:repeat(3,1fr);justify-items:center;opacity:0;pointer-events:none}.y i{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:#f1f2f4;color:#8995a0}.y svg{width:25px;height:25px}.y .me{background:color-mix(in srgb,var(--m) 11%,#fff)}.y .me svg{width:60px;height:60px}
/* Talk that runs on and buries it: only its shapes */
.o{position:absolute;inset:0;z-index:2;overflow:hidden;opacity:0}.o>div{position:absolute;left:20px;right:20px;top:0;display:grid;gap:11px}.o i{height:46px;border-radius:23px;background:#f1f2f4}.o i.ri{justify-self:end;background:color-mix(in srgb,var(--m) 15%,#fff)}.o img{width:132px;height:132px;border-radius:36px;object-fit:cover}
.p{position:absolute;left:0;top:0;width:54px;height:54px;margin:-27px;z-index:8;border-radius:50%;background:#ffffff8c;border:2.500px solid #fff;box-shadow:0 0 0 1.500px #0b1d2a2b,0 3px 14px #0b1d2a40;opacity:0;pointer-events:none}
.f{position:absolute;left:0;right:0;bottom:0;z-index:7;padding:0 20px calc(22px + env(safe-area-inset-bottom,0px));background:#fff}.f::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:72px;background:linear-gradient(#fff0,#fff);pointer-events:none}.f h2{display:grid;padding-left:8px;font-size:28px;line-height:40px;font-weight:740;letter-spacing:-.05em}.f h2 span{grid-area:1/1;opacity:0}.f .go{display:block;width:100%;margin-top:clamp(16px,5.5vh,46px);height:56px;border-radius:28px;color:#fff;font-size:17px;font-weight:650;letter-spacing:-.035em;background:radial-gradient(90% 120% at 50% 0,#ffffff38,#ffffff14 50%,#fff0),oklch(from var(--cam) calc(l - var(--dl,.045)*.6) calc(c*1.04) h)}.f .no{display:block;margin:4px auto 0;height:44px;padding:0 16px;font-size:15.5px;font-weight:600;color:#59636c}
@media(max-height:700px){.f h2{font-size:24px;line-height:34px}.y{top:calc(clamp(20px,9.5%,76px) + 280px)}}</style><main id="ph">
<div class="o" aria-hidden="true"><div><i style="width:150px"></i><i style="width:118px" class="ri"></i><img src="img/o9.webp" alt=""><i style="width:176px" class="ri"></i><i style="width:96px"></i><i style="width:204px"></i><i style="width:132px" class="ri"></i><i style="width:168px"></i><i style="width:110px" class="ri"></i><i style="width:188px" class="ri"></i><i style="width:140px"></i></div></div>
<div id="ui" aria-hidden="true">
<div class="hd"><h1>주섬주섬</h1><svg class="s" viewBox="0 0 24 24"><path d="m21 21-4.340-4.340"/><circle cx="11" cy="11" r="8"/></svg><svg class="s" viewBox="0 0 24 24"><path d="M10 5H3M12 19H3M14 3v4M16 17v4M21 12h-9M21 19h-5M21 5h-7M8 10v4M8 12H3"/></svg><div class="v"><span><svg class="s" viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM14 14h6v6h-6zM4 14h6v6H4z"/></svg></span><span><svg class="s" viewBox="0 0 24 24"><path d="M3.500 6h.01M3.500 12h.01M3.500 18h.01M8 6h13M8 12h13M8 18h13"/></svg></span></div></div>
<div class="ch"><span>전체</span><span>맛집·카페</span><span>놀거리</span><span>여행</span><span>쇼핑</span><span>콘텐츠</span></div>
<div class="dy">오늘</div><div id="ls"></div></div>
<div class="z" aria-hidden="true"><img src="img/o9.webp" alt=""><div><p>성수 생면 파스타</p><svg class="s go1" viewBox="0 0 24 24"><path d="M12 15V3M7.500 7 12 2.500 16.500 7M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></div></div>
<div class="y" aria-hidden="true"><i class="me"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g transform="translate(50 50) scale(1.25) translate(-32.5 -32.5)"><g fill="var(--m)"><path d="M7 36C3 30 9 19 19 15C30 11 40 13 43 21C46 30 39 37 25 39C16 41 10 40 7 36Z"/><path d="M5 48Q18 43 32 44Q52 39 59 44C66 50 45 56 29 56C11 57-4 54 5 48M12 50C18 54 48 51 52 46Q27 51 12 50" fill-rule="evenodd"/><ellipse cx="53" cy="15" rx="4" ry="7" transform="rotate(32 53 15)"/><circle cx="59" cy="27" r="3"/></g><g fill="#fff"><ellipse cx="25" cy="25" rx="2.3" ry="3.3"/><ellipse cx="35" cy="23" rx="2.3" ry="3.3"/></g></g></svg></i><i><svg class="s" viewBox="0 0 24 24"><path d="M21 11.500a8.500 8.500 0 0 1-12.500 7.500L3 21l2-5.500A8.500 8.500 0 1 1 21 11.500Z"/></svg></i><i><svg class="s" viewBox="0 0 24 24"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg></i></div>
<div class="p" aria-hidden="true"></div>
<div class="f"><h2 tabindex="-1"><span>카톡에 묻히던<br>우리들의 다음 데이트</span><span>발견하는 순간,<br>주섬주섬 담아두세요</span></h2><button class="go">다음</button><button class="no">건너뛰기</button></div>
</main>`;phone.append(host);
const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],P='<span class="pl"><svg viewBox="0 0 16 16"><path d="M2 1.8v12.4c0 .9 1 1.4 1.7.9l9.6-6.2c.7-.4.7-1.4 0-1.8L3.7.9C3 .4 2 .9 2 1.8Z"/></svg></span>',
pic=k=>'<img src="img/'+k+'.webp" alt="">',
CLIP='<svg class="s" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.540.540l3-3a5 5 0 0 0-7.070-7.070l-1.720 1.710M14 11a5 5 0 0 0-7.540-.540l-3 3a5 5 0 0 0 7.070 7.070l1.710-1.710"/></svg>',GRAM=gram,
S=d=>'<svg class="s" viewBox="0 0 24 24">'+d+'</svg>',
// kind, its sign, tile and sign colour; then title, whose, category, site, memo; then the picture
C=[
['릴스',GRAM,'#fdeef2','#e1306c',['성수 생면 파스타',0,'맛집·카페','instagram.com'],pic('o9')+P],
['유튜브','<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm5 3.700v6.600l5.600-3.300Z"/></svg>','#feeeec','#e8372c',['한강 피크닉 명당',1,'놀거리','youtube.com'],pic('o6')],
['블로그',S('<path d="M12 20h9"/><path d="M16.500 3.500a2.120 2.120 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),'#e9f7ee','#1d9a52',['창밖이 예쁜 한옥 카페',1,'맛집·카페','blog.naver.com'],pic('o7')],
['메모',S('<path d="M15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9Z"/><path d="M15 3v6h6M8 13h8M8 17h5"/>'),'#fff4d2','#9a7612',['같이 볼 영화',0,'생활·메모','','토요일 밤에 고르기']]];
// The first one kept ends at the bottom: each new one comes in above it
$('#ls').innerHTML=[...C].reverse().map(([n,s,b,f,r,th])=>`<div class="w"><div class="r"><div class="d"><b>${r[3]==='instagram.com'?GRAM:''}${r[0]}</b><div class="m"><i style="background:${r[1]?her:me}"></i><em>${r[1]?who:'나'}</em>${r[2]}${r[3]?CLIP+r[3]:''}</div>${r[4]?`<p>${r[4]}</p>`:''}</div>${th?`<div class="th">${th}</div>`:''}<span class="n">${n}</span><span class="k" style="--b:${b};--f:${f}">${s}</span></div></div>`).join('');
const OUT='cubic-bezier(.2,.8,.25,1)',POP='cubic-bezier(.3,1.5,.5,1)',DOWN='cubic-bezier(.32,.72,.25,1)',cur=[],
an=(e,k,o)=>{const a=e.animate(k,{fill:'both',easing:OUT,...o});cur.push(a);return a},w=()=>all('.w').reverse(),skip=()=>cur.forEach(a=>{try{a.finish()}catch{}});
// What is said, in the one place for it
function tell(n,t){
 const l=all('.f h2 span');if(n)an(l[n-1],[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-10px)'}],{delay:t,duration:220,easing:'ease-in',fill:n===1?'forwards':'both'});
 an(l[n],[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{delay:t+(n?210:0),duration:450});
}
function play(){
 const T={at:5400,down:620,read:640,step:760},l=w(),hs=l.map(e=>e.firstChild.offsetHeight);
 tell(0,250);
 an($('.o'),[{opacity:0},{opacity:1}],{delay:100,duration:350});an($('.o>div'),[{transform:'translateY(230px)'},{transform:'translateY(-270px)'}],{delay:100,duration:2500,easing:'cubic-bezier(.45,.1,.6,.95)'});
 an($('.o'),[{opacity:1},{opacity:0}],{delay:2250,duration:350,fill:'forwards'});
 found(l[0]);
 an($('#ui'),[{opacity:0},{opacity:1}],{delay:5150,duration:300});
 l.forEach((e,i)=>{const q=s=>e.querySelector(s),s=T.at+(i&&600)+i*T.step,g=s+T.read;
  if(!i)return first(e,q,s,hs[0],DOWN);
  an(e,[{height:'0px'},{height:hs[i]+'px'}],{delay:s,duration:T.down,easing:DOWN});
  an(e.firstChild,[{transform:`translateY(${-hs[i]}px)`},{transform:'none'}],{delay:s,duration:T.down,easing:DOWN});
  an(e.firstChild,[{opacity:0},{opacity:1}],{delay:s+60,duration:320});
  an(q('.n'),[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-16px)'}],{delay:g,duration:260,easing:'ease-in'});
  an(q('.d'),[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{delay:g+200,duration:480});
  an(q('.k'),[{opacity:1},{opacity:0}],{delay:g+80,duration:320,easing:'ease-in-out'});
  if(q('.th'))an(q('.th'),[{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'none'}],{delay:g+200,duration:480})});
 tell(1,2250)
}
// Found, shared, kept: two taps
function found(row){
 const z=$('.z'),y=$('.y'),p=$('.p'),B=$('#ph').getBoundingClientRect(),Z=z.getBoundingClientRect(),mid=q=>{const r=$(q).getBoundingClientRect();return[r.left+r.width/2-B.left,r.top+r.height/2-B.top]},a=mid('.go1'),b=mid('.y .me'),l=$('#ls').getBoundingClientRect(),
 at=([x,y],s)=>`translate(${x}px,${y}px) scale(${s})`,tap=(q,t)=>{an(p,[{opacity:0,transform:at(q,1.5)},{opacity:1,transform:at(q,1),offset:.45},{opacity:1,transform:at(q,.78),offset:.65},{opacity:0,transform:at(q,1.25)}],{delay:t,duration:620,fill:'none',easing:'ease-in-out'})};
 an(z,[{opacity:0,scale:.9},{opacity:1,scale:1}],{delay:2450,duration:450,easing:POP});
 tap(a,3250);an($('.go1'),[{transform:'none'},{transform:'scale(.8)'},{transform:'none'}],{delay:3560,duration:260,fill:'none'});
 an(y,[{opacity:0,transform:'translateY(-14px) scale(.9)'},{opacity:1,transform:'none'}],{delay:3720,duration:420,easing:POP});
 tap(b,4250);an($('.y .me'),[{transform:'none'},{transform:'scale(.86)'},{transform:'scale(1.06)'},{transform:'none'}],{delay:4560,duration:420,fill:'none'});
 an(y,[{opacity:1},{opacity:0}],{delay:4950,duration:220,easing:'ease-in',fill:'forwards'});
 // The picture itself becomes the first row's
 an(z.children[1],[{opacity:1},{opacity:0}],{delay:4950,duration:260,fill:'forwards'});
 const W=Z.width,H=Z.height,cut=(H-W)/2,tx=l.right-40-Z.left-W/2,ty=l.top+53-Z.top-H/2,k=76/W;
 an(z,[{transform:'none',clipPath:'inset(0px 0px round 32px)'},{transform:`translate(${tx}px,${ty}px) scale(${k})`,clipPath:`inset(${cut}px 0px round ${18/k}px)`}],{delay:5200,duration:650,easing:'cubic-bezier(.5,0,.15,1)',fill:'forwards'});
 an(z,[{opacity:1},{opacity:0}],{delay:5900,duration:160,fill:'forwards'})
}
function first(e,q,s,h,DOWN){
 an(e,[{height:'0px'},{height:h+'px'}],{delay:s,duration:400,easing:DOWN});for(const x of['.n','.k'])an(q(x),[{opacity:0},{opacity:0}],{delay:0,duration:1});
 an(q('.th'),[{opacity:0},{opacity:1}],{delay:5850,duration:80});an(q('.d'),[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{delay:s+380,duration:460})
}
let over=false;
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return skip();if(over)return;over=true;const end=()=>{host.remove();done(b.matches('.go'))};if(still)return end();host.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out',fill:'forwards'}).onfinish=end});
play();if(still)skip();else host.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'});$('h2').focus({preventScroll:true})
};
