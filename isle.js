// The couple's island: decorating, our flag, the diary, and the four games on foot.
// Everything is laid out in squares, one square being as wide as a pebble.
// Small orthographic renderer. Coordinates are in island units, +Y up, +Z toward the landing.
const Walk=(()=>{
const PI=Math.PI,TAU=PI*2,{sin,cos,sqrt,abs,pow,hypot,max,min,round}=Math;
const clamp=(v,l,h)=>min(h,max(l,v)),mix=(a,b,t)=>a+(b-a)*t,
add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,s)=>a.map(x=>x*s),dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0),
cross=(a,b)=>[a[1]*b[2]-b[1]*a[2],a[2]*b[0]-b[2]*a[0],a[0]*b[1]-b[0]*a[1]],unit=a=>mul(a,1/(hypot(...a)||1)),
axis=[[1,0,0],[0,1,0],[0,0,1]],apply=(m,p)=>[0,1,2].map(k=>m[0][k]*p[0]+m[1][k]*p[1]+m[2][k]*p[2]),
rgb=c=>c[0]==='@'?[2+ +c[1],0,0]:[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
// The lawn is 12 by 8 squares and the whole island, beach included, 16 by 12.
const U=1.15,AX=6*U,AZ=4*U,BX=8*U,BZ=6*U;
let T=[0,0,0],R=axis,S=1,V=[],I=[],mat=0,seed=721,spots={},where={},sat=[];
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296),
place=p=>add(T,mul(apply(R,p),S)),dir=v=>apply(R,v);
function group(p,angle,f,s=1,mode=mat){
 let old=[T,R,S,mat],a=angle; T=place(p);R=(typeof a=='number'?[[cos(a),0,-sin(a)],[0,1,0],[sin(a),0,cos(a)]]:a).map(dir);S*=s;mat=mode;f();[T,R,S,mat]=old
}
function roll(a){return [[cos(a),sin(a),0],[-sin(a),cos(a),0],[0,0,1]]}
function tilt(a){return [[1,0,0],[0,cos(a),sin(a)],[0,-sin(a),cos(a)]]}
function vtx(p,n,c){let i=V.length/10;V.push(...place(p),...dir(n),...c,mat);return i}
function grid(h,w,f){
 let start=V.length/10;
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  f(i/w,j/h,j,i);if(i&&j){let k=start+j*(w+1)+i;I.push(k-w-2,k-1,k,k-w-2,k,k-w-1)}
 }
}
let isle=-1,landV=0,landI=0,landKey='',marks=[],moored=[0,0],homePin=null,heroEye=0;
function ball(c,x,y,z,a,b=a,d=a,q=0,shape=1){
 let co=rgb(c);q=q||(a>.47?18:a>.16?12:8);
 grid(round(q*.65),q,(u,v)=>{
 let t=(v-.5)*PI,w=u*TAU,pt=[cos(w)*cos(t),sin(t),sin(w)*cos(t)],p=pt.map(i=>Math.sign(i)*pow(abs(i),shape)),n=pt.map(i=>Math.sign(i)*pow(abs(i),2-shape));
 vtx([x+a*p[0],y+b*p[1],z+d*p[2]],unit([n[0]/a,n[1]/b,n[2]/d]),co)})
}
// A chubby heart pebble: plump all around, with its tip toward the viewer.
function heart(c,size,flat,rows=40){
 const co=rgb(c),field=([x,y,z])=>{
  // Rounder sides and a blunter tip than the textbook curve.
  x*=.93;return x*x+z*z+2.1*y*y-1+Math.cbrt(1.12*(x*x+.09*y*y+.008))*z
 };
 const slope=p=>unit([0,1,2].map(i=>{const e=[0,0,0];e[i]=.004;return field(add(p,e))-field(sub(p,e))}));
 grid(rows,rows*2,(u,v)=>{
  const t=(v-.5)*PI,w=u*TAU,d=[cos(w)*cos(t),sin(t),sin(w)*cos(t)];let lo=0,hi=1.7;
  for(let i=0;i<20;i++){const m=(lo+hi)/2;field(mul(d,m))<0?lo=m:hi=m}
  const p=mul(d,lo),n=slope(p);
  vtx([p[0]*size,p[1]*size*flat,p[2]*size],unit([n[0],n[1]/flat,n[2]]),co)
 })
}
function box(c,x,y,z,w,h,d,r=.025){
 let size=[w/2,h/2,d/2],co=rgb(c);r=min(r,...size)*.996;let u=r?[0,.5,1,2,2.5,3]:[0,3];
 for(let k=0;k<3;k++)for(let sign of [-1,1]){
 let a=(k+1)%3,b=(k+2)%3,at=(n,v)=>v<=1?-size[n]+v*r:size[n]-(3-v)*r;
 grid(u.length-1,u.length-1,(s,t,j,i)=>{
 let p=[0,0,0];p[k]=size[k]*sign;p[a]=at(a,u[i]);p[b]=at(b,u[j]);
 let mid=p.map((x,l)=>clamp(x,-size[l]+r,size[l]-r)),normal=r?unit(sub(p,mid)):mul(axis[k],sign);
 vtx(add([x,y,z],r?add(mid,mul(normal,r)):p),normal,co)
 })}}
function tube(c,a,b,r,top=r,q=12){
 let co=rgb(c),y=unit(sub(b,a)),x=unit(cross(y,abs(y[0])>.95?axis[1]:axis[0])),z=cross(x,y),l=hypot(...sub(b,a));
 grid(5,q,(u,v,j)=>{
 let w=TAU*u,o=add(mul(x,cos(w)),mul(z,sin(w))),n=j<2?mul(y,-1):j>3?y:unit(add(o,mul(y,(r-top)/l)));
 vtx(add(j<3?a:b,mul(o,j==0||j==5?0:j<3?r:top)),n,co)})
}
const cyl=(c,x,y,z,r,h,t=r,q=20)=>tube(c,[x,y,z],[x,y+h,z],r,t,q);
function line(c,a,b,r){tube(c,a,b,r);ball(c,...a,r);ball(c,...b,r)}
function ring(c,p,r,t,vertical=false,q=32){
 let co=rgb(c);grid(9,q,(u,v)=>{
 let w=TAU*u,a=v*TAU,n=[cos(w)*cos(a),sin(a),sin(w)*cos(a)],b=add([cos(w)*r,0,sin(w)*r],mul(n,t));
 if(vertical){b=[b[0],b[2],b[1]];n=[n[0],n[2],n[1]]}
 vtx(add(p,b),n,co)})
}
function signal(key,p,type){spots[key]={p:place(p),type}}
function blob(a){return 1+.016*sin(a*3+.3)+.013*cos(5*a-.5)+.006*sin(9*a)}
function land(layers,x,z,ox=0,oz=0,q=130){
 grid(layers.length-1,q,(u,v,j)=>{
 let [r,y,c,ny]=layers[j],a=TAU*u,b=r*blob(a);
 vtx([ox+x*b*cos(a),y,oz+z*b*sin(a)],unit([cos(a)*sqrt(1-ny*ny),ny,sin(a)*sqrt(1-ny*ny)]),rgb(c))})
}
const cream='#fff6dd',white='#fffdf5',wood='#b46c3e',oak='#e5a55d',dark='#733e2f',red='#fd5342',teal='#13787b',leaf='#6dc454',yellow='#ffbb28';
let style,person,edit;
function bush(x,y,z,r,c='#5ec459'){
 ball(c,x,y+.25*r,z,r,.84*r,.91*r);
 for(let k=0;k<4;k++)ball(k%2?'#aada4a':c,x+r*(rnd()-.5),y+r*(.78+rnd()*.26),z+r*rnd()*.65,.092*r,.05*r,.14*r,6)
}
function tree(x,y,z,s,kind=0){
 group([x,y,z],rnd()*.7,()=>{
 cyl('#97532f',0,-.12,0,.18,1.83,.095);
 for(let i of [-1,1])tube(wood,[0,.7,0],[.5*i,1.48,0],.105,.06);
 if(kind===1){
 for(let k=0;k<3;k++){let r=.94-k*.16,h=.65+k*.57;let color=['#15855f','#31a565','#5dbb5f'][k];
 group([0,h,0],0,()=>land([[.05,0,color,-1],[.88,0,color,-.8],[1,.13,color,.05],[.96,.29,color,.45],[.17,1.3,color,.64],[0,1.35,color,1]],r,r,0,0,20))}
 }else{
 let pink=kind===2,cols=pink?['#f5899e','#ffabb2','#ffc0b4']:['#50ab4f','#70c644','#96d647'];
 for(let [a,b,d,r,i] of [[0,1.75,0,1.02,0],[-.6,1.67,0,.66,1],[.61,1.78,-.1,.7,0],[.25,1.9,.5,.72,1],[-.22,2.39,-.04,.88,2],[.48,2.37,.11,.56,1],[-.52,2.1,.5,.54,1]])ball(cols[i],a,b,d,r,r*.99,r,14);
 for(let i=0;i<12;i++){
 let a=i*2.39,b=1.52+rnd()*1.24,r=(b>2.42?.82:1.09),px=cos(a)*r,pz=sin(a)*r;
 if(i%2&&!pink){ball('#ff7826',px,b,pz,.151,.163,.15);ball('#437c36',px+.045,b+.16,pz,.089,.042,.07)}
 else ball(pink?'#ffe1cc':'#bcdf48',px,b,pz,.115,.06,.083,6)
 }}
 },s)
}
function flower(x,y,z,c,scale=1){
 group([x,y,z],rnd()-.5,()=>{
 tube('#58a23d',[0,0,0],[0,.23,0],.018,.015,5);
 ball('#6bbf3e',-.054,.1,0,.077,.036,.04,6);
 for(let a=0;a<6;a++)ball(c,.073*cos(a*PI/3),.23+.06*sin(a*PI/3),-.03*sin(a*PI/3),.057,.056,.05,6);
 ball('#ffb621',0,.25,.036,.048,.047,.05,6)
 },scale)
}
function blooms(x,z,k=6,r=.72,y=.59){
 for(let i=0;i<k;i++){let a=i*2.4,b=r*sqrt((i+.2)/k);flower(x+b*cos(a),y,z+b*sin(a)*.65,[white,'#ffca2b',white,'#ff7b67'][i%4],.55+rnd()*.48)}
}
function fence(x,z,n,yaw){
 group([x,.54,z],yaw,()=>{
 for(let i=0;i<n;i++){box(cream,i*.46,.42,0,.235,.83,.13,.046);ball(cream,i*.46,.796,0,.118,.103,.066)}
 for(let h of [.245,.568])box('#f5dbad',.23*(n-1),h,-.078,n*.46,.128,.105)
 })}
function cottage(x,z,yaw){
 group([x,.59,z],yaw,()=>{
 let roof=style.roof||'#ed6040',base='#ffe5ac';
 box(base,0,.96,0,2.86,1.95,2.39,.105);
 box('#cd7746',0,.12,0,2.94,.23,2.47,.04);
 box(cream,0,1.032,0,2.88,1.72,2.42,.06);
 // gable, round loft window, ridge and individually scalloped tiles
 for(let i=0;i<17;i++)box(base,0,1.87+.073*i,0,2.83-.163*i,.086,2.38,0);
 for(let s of [-1,1]){
 group([0,3.14,0],roll(-s*.72),()=>{
 box('#ad5139',1.11*s,-.06,0,2.32,.19,2.96,.06);
 for(let j=0;j<5;j++)for(let i=0;i<10;i++){
 let a=(j+.5)*.45*s,t=(i-4.5)*.301;
 box(roof,a,.173-j*.025,t,.554,.177,.334,.082)}
 box('#fff3d2',1.12*s,-.047,1.523,2.4,.216,.147,.069)
 })
 }
 for(let i=0;i<10;i++)tube(roof,[0,3.373,-1.55+i*.31],[0,3.361,-1.22+i*.31],.148,.167);
 box('#bf6442',.86,2.871,-.56,.47,1.43,.47,.046);
 box('#ffd39d',.86,3.42,-.56,.5,.1,.5);box('#aa5844',.86,3.58,-.56,.607,.22,.607,.05);
 puff(.86,3.702,-.56);
 tube('#4b989f',[0,2.39,1.18],[0,2.39,1.25],.285,.285,26);
 ring('#c17a45',[0,2.39,1.26],.29,.06,true);
 for(let k of [-1,1])box(cream,0,2.39,1.26,k>0?.55:.044,k>0?.044:.55,.056);
 for(let [r,c,d] of [[.478,oak,1.214],[.392,teal,1.282]]){
 box(c,-.44,.66,d,r*2,1.21,.108,.04);
 tube(c,[-.44,1.23,d-.053],[-.44,1.23,d+.053],r,r,28)}
 ball(yellow,-.199,.76,1.381,.075);ring(cream,[-.44,1.27,1.346],.15,.028,true);ball('#94e7ed',-.44,1.27,1.336,.138,.137,.014);
 for(let s of [-1,1]){
 group([1.444*s,.84,.1],PI/2*s,()=>windowAt(0,.2,0));
 box(oak,s*1.335,1,1.18,.127,1.749,.128)
 }
 function windowAt(a,b,d){
 box(wood,a,b,d,.864,.925,.12,.06);box('#76c8d6',a,b,d+.06,.733,.79,.06);
 for(let j of [0,1])box(cream,a,b,d+.117,j?.762:.06,j?.061:.825,.07);
 box(oak,a,b-.448,d+.063,1.02,.112,.28)
 }
 windowAt(.705,1.045,1.218);
 box('#995035',.693,.489,1.412,.953,.202,.292);
 for(let i=0;i<7;i++)ball(i%2?'#fff3ce':'#ff7964',.34+i*.118,.665+rnd()*.08,1.454,.098);
 box('#e6ab69',-.436,.12,1.444,1.119,.268,.47,.06);
 box('#f6c584',-.436,.042,1.756,1.316,.152,.35,.044);
 signal('home',[-.33,3.58,.72],'HouseHeart')
 },.94)
}

function dock(x,z,yaw){
 group([x,0,z],yaw,()=>{
 for(let i=0;i<9;i++){
 box(i%2?'#da9559':'#e4a464',0,.362,i*.341,1.48+rnd()*.066,.165,.32,.046);
 for(let s of [-1,1])ball('#955438',s*.554,.443,i*.341,.026,.011,.026,5)
 }
 for(let i of [.11,1.43,2.69])for(let s of [-1,1]){
 cyl('#aa6237',s*.707,-.12,i,.116,.854);
 cyl('#efb56d',s*.707,.729,i,.112,.038);
 for(let j=0;j<2;j++)ring(cream,[s*.707,.55+.075*j,i],.12,.035,false,12)
 }
 ring('#fd5935',[-.736,.73,1.471],.335,.099,true);
 for(let i of [-1,1])for(let j of [-1,1])ball(white,-.736+.239*i,.73+.234*j,1.471,.111,.109,.105);
 
 })
}
function gull(x,y,z,s=1){
 group([x,y,z],x>0?-.77:.84,()=>{
 for(let i of [-1,1])line('#f99423',[i*.061,0,0],[i*.064,.144,0],.021);
 ball(white,0,.241,0,.158,.139,.227);ball(white,0,.391,.121,.125);
 for(let i of [-1,1]){ball('#34393b',i*.084,.425,.201,.023);ball('#97a9c9',i*.105,.255,-.058,.074,.099,.183)}
 ball('#ff9f04',0,.366,.265,.059,.042,.097)
 },s)
}
function boat(x,z,a,s,mode=3){
 group([x,0,z],a,()=>{
 ball('#a95a30',0,.18,0,1.01,.277,.48,20,.68);
 ball('#fff4da',0,.28,0,1.023,.216,.503,20,.68);
 ball(style.stripe,0,.403,0,.96,.107,.455);
 cyl(wood,0,.45,0,.044,1.96);
 for(let i of [1,-1]){
 let co=rgb(i==1?white:style.stripe);
 grid(1,10,(u,v)=>vtx([i*(.069+u*(i==1?.87:.708)*(1-v)),.693+v*(i==1?1.468:1.218),sin(PI*u)*.205*(1-v)],[0,.27,1],co))}
 box(red,.193,2.302,0,.401,.216,.045)
 },s,mode)
}
function mail(){
 cyl(wood,0,0,0,.086,.895);box(red,0,.919,0,.551,.365,.526,.094);
 tube(red,[-.272,1.049,0],[.272,1.049,0],.255,.255,18);
 box('#8e3426',0,1.088,.253,.357,.078,.036);
 box(cream,0,.902,.27,.267,.103,.035);
 box(wood,.279,1.199,0,.055,.493,.05);
 box('#fdc13e',.304,1.429,.09,.044,.173,.232)
}
function chair(){
 for(let i of [-1,1])for(let j of [-1,1])box(wood,i*.612,.235,j*.243,.111,.469,.12);
 for(let h of [.634,.908])box(oak,0,h,-.288,1.759,.228,.102);
 for(let d of [-.222,.056,.329])box('#ecad65',0,.45,d,1.752,.126,.25)
}
function rock(x,y,z,r){
 group([x,y,z],rnd()*TAU,()=>ball(['#9398a4','#a1a2a1','#b5b5ac','#85939d'][round(rnd()*3)],0,.131*r,0,r,.734*r,r*.85,10,.69))
}
function star(x,z,r){
 group([x,.341,z],rnd()*TAU,()=>{
 for(let i=0;i<5;i++){let a=i/5*TAU;tube('#ff7650',[0,0,0],[r*cos(a),.015,r*sin(a)],.092,.021,7)}
 })
}

// Radii, half-height, depth, slant, shape exponent, base tone, mineral inclusions
const minerals=[
 [.81,.51,.59,-.055,.80,'#f5e4cb','#dba971'],
 [.54,.83,.47,-.035,.45,'#495365','#e6dbce'],
 [.79,.61,.56,.16,.65,'#dd954f','#ffdb93'],
 [.75,.65,.60,.02,.79,'#494853','#2a2b35'],
 [.84,.52,.60,-.05,.81,'#dd875d','#ffe5b5'],
 [.80,.54,.59,.06,.76,'#91a39b','#aecf42'],
 [.78,.60,.58,-.03,.78,'#e8b0aa','#f8e6da'],
 [.69,.71,.63,0,.93,'#f5e4cb','#dba971'],
 [.68,.60,.54,-.03,.5,'#f5e4cb','#dba971']
]
let eyeLine=0
// The surface of every stone is painted per pixel in the shader, so it stays sharp up close.
// Codes 0 to 6 are the members' own pebbles, then basalt, granite, marble, sandstone, rose quartz, jade, amethyst and lapis lazuli. 15 is the heart that gets thrown.
const stoneTag=code=>1.3+code*.0125,stoneBase=[...minerals.slice(0,7).map(m=>m[5]),'#737883','#e4e0dc','#f3f1ed','#e0ab74','#f3c0be','#8fd6b2','#b79be0','#3d70bf'];
// Shape and color follow the member unless they picked their own.
function pebble(who,{hat,glasses,shape,rock},sad=false){
 const i=shape??who,[rx,h,rz,lean,p]=minerals[i],code=rock?6+rock:who,tone=rgb(stoneBase[code])
 const signed=x=>Math.sign(x)*pow(abs(x),p),cap=hat===4,rollHat=[-.04,-.11,.106,.07,-.06,.06,-.05,0,-.04][i]
 const center=h*.978+.022,faceY=i===1?-.05:-.095
 const noise=(a,b)=>sin(a*3+b*6.1+i)*.5+sin(a*5-b*3)*.28+sin(2*a+3*b)*.22
 const seam=(a)=>.41+rollHat*cos(a)+.045*sin(a)
 const roundAt=v=>pow(max(0,1-pow(abs(v),2/p)),p/2)
 function crossPt(a,t,bump=true){
  const v=roundAt(t),sx=signed(cos(a)),sz=signed(sin(a)),q=v*(1+(bump?(.036*noise(a,t)+.019*sin(7*a+4*t)):0))
  return [rx*sx*q+lean*t,h*t,rz*sz*q]
 }
 const slant=-.35
 group([0,center,0],tilt(slant),()=>{
  const gap=i===1?.181:.217,ox=.149,oy=.15
  const rockTag=mat;mat=stoneTag(code)
  grid(75,116,(u,v)=>{
   let a=u*TAU,t=signed(sin((v-.5)*PI))
   if(cap)t=min(t,seam(a)+.025)
   const [x,y,z]=crossPt(a,t),nx=cos(a),nz=sin(a)
   const norm=x=>Math.sign(x)*pow(abs(x),2-p)
   let n=unit([norm(nx)*roundAt(t)/rx,Math.sign(t)*pow(abs(t),2/p-1)/h-lean*nx,norm(nz)*roundAt(t)/rz])
   // Slip the upper stone under the cap cuff, including slanted and flat-topped stones.
   let uX=x,uZ=z
   if((hat===1||hat===5||hat===3)&&t>.12){
    const c=cos(rollHat),s=sin(rollHat),a1=x-lean*.82,b1=y-h*.91
    let X=a1*c+b1*s,Y=b1*c-a1*s
    const enter=hat===1?-.146:hat===3?-.098:-.174
    const w=clamp((Y-enter+.092)/.087,0,1),rad=hypot(X/rx,z/rz)
    const shrink=mix(1,min(1,hat===3?.479/max(.001,hypot(X,z)):(hat===1?.902:.946)/max(.001,rad)),w)
    X*=shrink;uZ*=shrink;uX=lean*.82+X*c-Y*s
   }
   vtx([uX,y,uZ],n,[x,y,z])
  })
  mat=rockTag
  // Measure each stone surface independently. The lip, glaze and pupil share the same curved seat.
  function frontDepth(x,y){
   let lo=0,hi=PI,t=clamp(y/h,-.985,.985)
   for(let j=0;j<11;j++){
    let a=(lo+hi)*.5
    if(crossPt(a,t)[0]>x)lo=a;else hi=a
   }
   return crossPt((lo+hi)*.5,t)[2]
  }
  const faceX=lean*faceY,ey=h*faceY,eyeDepth=frontDepth(faceX+gap,ey)
  eyeLine=center+ey*cos(slant)-eyeDepth*sin(slant)
  for(const side of [-1,1]){
   const ex=gap*side+faceX,ze=frontDepth(ex,ey)
   const ax=clamp((frontDepth(ex+.092,ey)-frontDepth(ex-.092,ey))/.184,-.265,.265)
   const ay=clamp((frontDepth(ex,ey+.086)-frontDepth(ex,ey-.086))/.172,-.151,.151)
   const radial=(x,y)=>sqrt((x/ox)**2+(y/oy)**2)
   const bed=(x,y)=>ze+ax*x+ay*y-.68*(x*x+y*y)
   const glaze=(x,y)=>bed(x,y)+.061-.055*pow(radial(x,y),2)
   group([ex,ey,0],0,()=>{
    const profile=[
     [1.03,-.012,tone,.2],[1.0,.006,tone.map(c=>c*.86),.45],[.965,.013,rgb('#efe5d3'),.6],[.9,.02,rgb('#fbf4e4'),.55],[.771,.029,rgb('#fffaec'),.5],
     [.545,.04,rgb('#fffdf2'),.36],[.27,.048,rgb('#fffef7'),.18],[0,.05,rgb('#fffef7'),0]]
    grid(profile.length-1,40,(u,v,j)=>{
     const a=u*TAU,[r,d,c,n]=profile[j],x=ox*r*cos(a),y=oy*r*sin(a)
     const ambient=j<2?1:1-.07*max(0,sin(a))*pow(r,2)
     vtx([x,y,bed(x,y)+d],unit([n*cos(a)-ax*.31,n*sin(a)-ay*.31,sqrt(1-n*n)]),mul(c,ambient))
    })
    // The ink follows the convex porcelain instead of forming a second protruding sphere.
    const px=.022,py=.009
    grid(9,36,(u,v,j)=>{
     const a=u*TAU,r=1-v,x=px+.088*r*cos(a),y=py+.089*r*sin(a)
     const c='#2a2321',warm=0
     vtx([x,y,glaze(x,y)+.0048+.006*(1-r*r)],unit([5*x,5*y,1]),add(rgb(c),[warm,warm*.67,warm*.34]))
    })
    // A single, soft pinprick in the dark pupil.
    ball('#e0ded6',-.003,.045,glaze(-.003,.045)+.013,.016,.016,.007,14)
   },1,1.25)
   if(glasses){
    const r=gap*.956,zr=rz+.128
    ring('#784322',[ex,ey,zr],r,.027,true,48);ring('#f6be60',[ex,ey+.006,zr+.014],r,.017,true,48)
    line('#71412b',[ex+side*r,ey,zr],[side*rx*.968,ey+.03,.059],.019)
    box('#efd085',ex+side*r,ey,zr+.021,.054,.036,.022,.008)
   }
  }
  // Lifted inner brows for the moment a stone is let go.
  if(sad)for(const side of [-1,1]){
   const at=(x,y)=>{const u=faceX+side*x,v=ey+y;return [u,v,frontDepth(u,v)+.028]},ink=dot(tone,[.3,.59,.11])<.42?'#d8cdbd':'#2b211e'
   line(ink,at(gap-.085,.215),at(gap+.1,.15),.017)
  }
  if(glasses)line('#9d5730',[faceX-.049,ey+.008,rz+.139],[faceX+.049,ey+.008,rz+.139],.023)
  // The hat replaces the entire cap of the head. Stitching and brim use its actual cross section.
  function wrap(rows,edge){
   grid(rows.length-1,64,(u,v,j)=>{
    const a=TAU*u,[r,d,tint,ny]=rows[j],cut=mix(edge(0)-rollHat,edge(a),min(1,r*1.55)),[x,y,z]=crossPt(a,cut,false)
    const ang=cos(a),front=sin(a)
    vtx([(x-lean*cut)*r+lean*cut,y+d,z*r],unit([ang*sqrt(1-ny*ny),ny,front*sqrt(1-ny*ny)]),rgb(tint))
   })
  }
  mat=1.09375
  if(cap){
   const khaki='#cd9651',straw='#ffdc94',olive='#546432'
   const profile=[[.937,-.004,'#513922',-.9],[1.03,-.023,'#865231',-.9],[1.169,-.075,'#b57638',-.65],[1.201,-.057,'#9a592f',-.27],[1.207,-.031,khaki,.25],[1.193,-.017,straw,.65],[1.159,-.009,'#d49d55',.75],[1.15,-.003,'#fbd897',.8],[1.05,.056,khaki,.81],[1.01,.068,'#915329',.71],[1.009,.073,'#32361e',.15],[.997,.094,olive,.16],[.98,.179,'#778049',.16],[.968,.198,'#383d20',.16],[.961,.205,'#af773a',.21],[.948,.221,straw,.18],[.873,.358,khaki,.29],[.835,.421,'#f6cf90',.51],[.823,.43,'#bb7d40',.52],[.807,.449,'#ffda98',.57],[.707,.519,'#eebc79',.72],[.556,.548,'#f5ca88',.92],[.374,.566,'#efbe79',.97],[.039,.575,'#ffdc96',1],[0,.576,khaki,1]]
   wrap(profile,seam)
   const cloth=(a,r,dy)=>{
    const cut=seam(a),[x,y,z]=crossPt(a,cut,false)
    return [(x-lean*cut)*r+lean*cut,y+dy,z*r]
   }
   for(let j=0;j<46;j++){
    const a=j*TAU/46
    tube('#ffe3a8',cloth(a,1.14,.008),cloth(a+.065,1.14,.008),.006,.006,5)
   }
   for(let j=0;j<6;j++){
    const a=TAU*j/6+.042
    for(let k=14;k<17;k++){
     const [r,d]=profile[k],[n,e]=profile[k+1]
     tube('#b5793c',cloth(a,r+.005,d),cloth(a,n+.005,e),.007,.007,6)
    }
   }
   const loc=cloth(.94,.998,.135)
   group(loc,.443,()=>{
    ball('#713f28',0,0,0,.085,.085,.039,20)
    ball('#efab45',0,.004,.016,.063,.062,.037,20)
    ball('#ffe39c',-.014,.024,.052,.022,.02,.01,12)
   })
  }
  if(hat===9){
   const edge=a=>.398+.079*cos(a)*[.4,-1,1,.5,-.4,.7,.4,.3,.4][i]
   const rib=[[0,.004,'#16413e'],[.037,.024,'#024338'],[.084,.033,'#009378'],[.19,.036,'#029c83'],[.197,.038,'#ffeaba'],[.316,.038,'#fff9e6'],[.325,.036,'#057a62'],[.664,.036,'#00a584'],[.675,.038,'#fbeed0'],[.796,.038,'#fffdea'],[.805,.036,'#04826e'],[.924,.033,'#06a684'],[.978,.024,'#006758'],[1,.004,'#094c42']]
   grid(rib.length-1,112,(u,v,j)=>{
    const [f,offset,c]=rib[j],a=u*TAU,t=edge(a)+(f-.5)*.193/h,[x,y,z]=crossPt(a,t)
    vtx([x+offset*cos(a),y,z+offset*sin(a)],unit([cos(a),t+2*(f-.5),sin(a)]),mul(rgb(c),1+.033*cos(u*TAU*56)))
   })
   let a=2.388,[x,y,z]=crossPt(a,edge(a))
   group([x-.032,y,z+.028],-.665,()=>{box('#006350',0,0,0,.087,.202,.035,.01);box('#edfff3',0,.011,.019,.046,.028,.01,.004)})
  }
  function leafBlade(side,size,color){
   group([0,0,0],roll(side*.493),()=>{
    const pt=u=>[side*u*size,.063*sin(u*PI),.066*pow(max(0,sin(u*PI)),.63)]
    grid(12,32,(u,v)=>{
     const a=TAU*v,r=pow(max(0,sin(u*PI)),.63)
     const n=unit([side*(2*u-1)*.59,cos(a),sin(a)])
     vtx([side*u*size,.063*sin(u*PI)+r*.101*cos(a),r*.066*sin(a)],n,mul(rgb(color),.81+.255*(1-u)+.08*cos(a)))
    })
    for(let j=0;j<8;j++)tube('#bce964',pt(j/9),pt((j+1)/9),.009,.007,5)
   })
  }
  group([lean*.82,h*.91,0],roll(rollHat),()=>{
   if(hat===0){
    tube('#448027',[0,-.038,0],[.016,.224,0],.046,.031)
    group([.016,.19,0],0,()=>{leafBlade(-1,.472,'#96ce35');leafBlade(1,.51,'#56b638')})
   }else if(hat===1){
    const roomy=i===8?1.1:1,w=rx*.988*roomy,b=rz*1.058*roomy
    const crown=(a,u,f=1)=>[w*f*cos(a)*cos(u*PI*.5),-.143+.486*sin(u*PI*.5),b*f*sin(a)*cos(u*PI*.5)]
    grid(19,72,(v,u)=>{
     const a=v*TAU
     vtx(crown(a,u),unit([cos(a),2.1*Math.tan(u*PI*.5),sin(a)]),mul(rgb('#f34738'),(.94+.072*sin(a*3)**2)*(1-.35*max(0,1-u*9))))
    })
    grid(4,72,(v,u)=>{
     const a=TAU*v,step=round(u*4),r=[.73,.94,.99,1,.995][step],y=[-.164,-.16,-.151,-.112,-.074][step]
     vtx([w*r*cos(a),y,b*r*sin(a)],unit([cos(a),u<.49?-.81:.14,sin(a)]),rgb(['#6e2423','#842223','#9c2921','#cc3427','#ed4938'][step]))
    })
    for(let j=0;j<6;j++){
     const a=j*TAU/6+PI*.5
     for(let k=0;k<11;k++)tube('#b9322b',crown(a,k/11,1.002),crown(a,(k+1)/11,1.002),.008,.008,6)
     const b=crown(a+PI/6,.485,1.012)
     ball('#b22129',...b,.019,.02,.017,10)
    }
    ball('#a81e2a',0,.35,0,.067,.038,.067)
    const bill=(u,v,y=0)=>{
     const f=2*u-1,t=sqrt(max(0,1-f*f))
     return [w*.971*f,-.071-.101*f*f-.087*v+y,b*(.936*t+.585*t**.58*v)]
    }
    grid(7,56,(u,v)=>vtx(bill(u,v),unit([(u-.5)*.72,.9,.14]),rgb(v>.94?'#c93630':'#f94436')))
    for(let j=0;j<45;j++){
     tube('#ac2921',bill(j/45,1,-.022),bill((j+1)/45,1,-.022),.024,.024,7)
     if(j%2)tube('#ff9872',bill(j/45,.79,.006),bill((j+1)/45,.79,.006),.006,.006,5)
    }
    group([0,.105,b*.879],tilt(-.495),()=>{
     box('#ffe6be',0,0,0,.217,.137,.043,.019);ball('#be3123',0,.006,.025,.061,.032,.01)
    })
   }else if(hat===2){
    ball('#ff8616',0,.157,0,.242,.215,.239,30,.89)
    cyl('#5f8131',0,.339,0,.033,.108,.016,9)
    group([0,.383,0],roll(-.28),()=>leafBlade(1,.304,'#6ba433'))
   }else if(hat===3){
    cyl('#cfb99f',0,-.111,0,.511,.359,.49,40);cyl('#fff9e9',0,-.105,0,.54,.31,.511,48)
    ring('#fff3d7',[0,-.094,0],.532,.022);ring('#d5a665',[0,-.066,0],.542,.009)
    for(let n=0;n<16;n++){const a=n*TAU/16;tube('#eadbc4',[.537*cos(a),-.036,.537*sin(a)],[.512*cos(a),.206,.512*sin(a)],.011,.016,7)}
    for(let n=0;n<7;n++)ball(white,.364*cos(n*TAU/7),.314,.35*sin(n*TAU/7),.267,.259,.238,21)
    ball(white,0,.397,0,.404,.331,.353,22)
   }else if(hat===5){
    grid(24,112,(u,v)=>{
     let a=u*TAU,b=v*PI*.5,r=pow(cos(b),.86)*(1+.009*cos(a*56))
     vtx([rx*r*cos(a),-.088+.558*sin(b),rz*r*sin(a)],unit([cos(a),1.53*Math.tan(b),sin(a)]),mul(rgb('#f46c37'),.965+.067*cos(a*56)))
    })
    const rib=[[-.176,.99,'#982a16'],[-.161,1.029,'#c34a20'],[-.132,1.044,'#ff833c'],[.028,1.05,'#fc7530'],[.048,1.028,'#ff9947'],[.052,.954,'#ad341c']]
    grid(rib.length-1,144,(u,v,j)=>{
     const a=u*TAU,[y,w,c]=rib[j],r=w+.009*cos(a*48)
     vtx([rx*r*cos(a),y,rz*r*sin(a)],unit([cos(a),j===0?-.74:j===4?.53:.13,sin(a)]),mul(rgb(c),.986+.118*cos(a*48)))
    })
    group([rx*.42,-.054,rz*.96],.34,()=>{box(cream,0,0,0,.151,.168,.038,.019);box('#cb512b',0,0,.022,.069,.033,.023,.011)})
    ball('#fad8ad',0,.516,0,.14,.14,.14,22)
    for(let j=0;j<12;j++)ball(cream,.124*cos(j*2.4),.507+.096*sin(j*1.12),.092*sin(j*2.4),.043)
   }else if(hat===6){
    group([.16,.041,.349],tilt(.18),()=>{
     for(let j=0;j<8;j++)group([0,0,0],roll(j*TAU/8),()=>ball(white,.187,0,0,.158,.088,.082,16))
     ball('#ef9a17',0,0,.041,.132,.133,.1);ball('#ffd34a',0,.009,.072,.114,.119,.086)
    })
   }else if(hat===7){
    cyl('#ffd55a',0,-.12,0,.379,.802,.014,36)
    ring('#ef9741',[0,-.102,0],.374,.024)
    for(let j=0;j<3;j++){const y=.016+j*.196,r=.329-j*.089;cyl(['#43b4a2','#f45155','#65b7ec'][j],0,y,0,r,.093,r-.042,32)}
    ball(red,0,.681,0,.105)
   }
  })
  if(hat===8){
   grid(54,14,(u,v)=>{
    const a=u*PI,b=v*TAU,c=cos(a),d=sin(a)
    vtx([(rx+.074)*signed(c)+.062*c*cos(b),(h+.093)*signed(d)+.061*d*cos(b),.084*sin(b)],unit([c*cos(b),d*cos(b),sin(b)]),rgb(cos(b)>.25?'#397cc4':'#1e3558'))
   })
   for(let s of [-1,1]){
    const ear=(off,l,r,c)=>tube(c,[s*(rx+off),0,0],[s*(rx+off+l),0,0],r,r,32)
    ear(-.072,.136,.205,'#1b2841');ear(.059,.051,.234,'#28569b');ear(.106,.084,.216,'#497dca');ear(.188,.024,.173,'#284e88')
    ear(.209,.019,.119,'#5fa2ed');ear(.222,.018,.052,'#ffca56')
    box('#b1dafa',s*(rx+.064),.148,.152,.053,.11,.052,.018)
   }
  }
  mat=rockTag
 })
}

let vent=[0,0,0]
const disc=(c,x,y,z,r,d=.06)=>tube(c,[x,y,z],[x,y,z+d],r,r,40);
function puff(x,y,z){
 vent=place([x,y,z])
 for(let q=0;q<4;q++)group([x,y,z],0,()=>ball(white,0,0,0,.064+q*.014),1,8+q)
}
const carved=new Map(),lookKey=({id,look:l})=>[id,l.hat,!!l.glasses,l.shape??id,l.rock||0].join('/');
function carve(p,sad=false){
 const key=lookKey(p)+'/'+sad;
 if(!carved.has(key)){
  if(carved.size>24)carved.clear();
  const old=[V,I,T,R,S,mat,eyeLine];
  let m;
  try{
   V=[];I=[];T=[0,0,0];R=axis;S=1;mat=1;pebble(p.id,p.look,sad);
   let top=0;for(let i=1;i<V.length;i+=10)top=max(top,V[i]);
   m={v:Float32Array.from(V),ind:Uint32Array.from(I),top,eye:eyeLine}
  }finally{[V,I,T,R,S,mat,eyeLine]=old}
  carved.set(key,m)
 }
 return carved.get(key)
}
function statue(p,s,sad){
 const {v,ind,eye}=carve(p,sad),from=V.length/10;
 for(let i=0;i<v.length;i+=10)V.push(v[i]*s,v[i+1]*s,v[i+2]*s,v[i+3],v[i+4],v[i+5],v[i+6],v[i+7],v[i+8],v[i+9]);
 for(const n of ind)I.push(from+n);
 return eye*s
}

const vs=`#version 300 es
precision highp float;
layout(location=0) in vec3 p;
layout(location=1) in vec3 n;
layout(location=2) in vec3 c;
layout(location=3) in float tag;
uniform mat4 view, light;
uniform vec4 actor;
uniform float time,squash,grow;
uniform vec4 vessel;
uniform vec4 crate;
uniform float crush;
uniform vec2 lids;
uniform vec3 vent;
uniform vec3 tints[5];
// How much it is spring, summer, autumn, winter.
uniform vec4 season;
out vec3 pos,N,col,uv,localPoint;
out float mode;
flat out float own;
void main(){
 pos=p;N=n;mode=tag;own=step(1.5,c.r);col=c.r>1.5?tints[int(c.r-1.5)]:c;localPoint=p;
 if(tag>=1.&&tag<1.5){
  float s=sin(actor.w),d=cos(actor.w);
  mat2 r=mat2(d,-s,s,d);
  pos.xz=r*p.xz;N.xz=r*n.xz;
  if(tag==1.25){
   pos.y=mix(pos.y,lids.x+.014*abs(p.x),lids.y*.955);
   col=mix(col,vec3(.172,.108,.087),smoothstep(.66,.96,lids.y));
  }
  // Lying snow is the one thing that does not breathe.
  if(tag<1.002||tag>1.01)pos.y*=(1.+.011*sin(3.*time))*(1.-squash);pos=pos*grow+actor.xyz;
 }
 if(tag==3.){
  float s=sin(vessel.w),d=cos(vessel.w);mat2 r=mat2(d,-s,s,d);
  pos.xz=r*p.xz;N.xz=r*n.xz;
  pos+=vessel.xyz;
  pos.y+=.056*sin(time*1.61)+.043*cos(time*1.63)*p.x;
 }
 if(tag==5.){
  pos.xz=crate.xz+(p.xz-crate.xz)*(1.+crush*.55);
  pos.y=crate.y+(p.y-crate.y)*(1.-crush)+crate.w;
 }
 if(tag>=6. && tag<7.){
  float a=fract(tag)*6.283;
  pos.x+=(.061*sin(time*1.63+a)+.028*sin(2.05*time+a*.61))*smoothstep(.62,3.32,p.y);
  pos.z+=.037*sin(time*1.26+a)*smoothstep(.68,3.46,p.y);
 }
 if(tag>=8. && tag<=11.){
  float t=fract((tag-8.)*.25+time*.273);
  pos=vent+(p-vent)*smoothstep(0.,.13,t)*(1.-smoothstep(.74,1.,t))*(.75+t*1.36);
  pos+=vec3(.43*t*t+.064*t*sin(time*2.06+tag),.057+t*1.295,-.16*t);
  col=mix(vec3(1.),vec3(.89,.953,.97),t);
 }
 // What the season lets fall: petals, leaves or snow, one mesh drawn many times, each with its own way down.
 if(tag==7.){
  float i=float(gl_InstanceID),snow=season.w,leaf=season.z;
  vec3 h=fract(sin(vec3(i*12.9898,i*78.233,i*37.719)+1.)*43758.5453);
  float t=fract(h.y*7.+h.x+time*(.042+.026*h.z)*(1.+.35*snow)),a=time*(.8+1.7*h.x)+i;
  vec3 q=p*mix(vec3(1.,.16,.66),vec3(1.),snow);
  q.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*q.xy;q.yz=mat2(cos(a*.7),sin(a*.7),-sin(a*.7),cos(a*.7))*q.yz;
  float size=(.18*season.x+.215*leaf+.1*snow)*(.7+.65*h.y)*smoothstep(0.,.06,t)*smoothstep(1.,.95,t);
  pos=q*size+vec3((h.x-.5)*36.+(1.5-.9*snow)*sin(time*.6+i)+t*2.6,15.*(1.-t)-.1,(h.z-.5)*56.);
  col=mix(mix(vec3(1.,.77,.83),vec3(1.,.9,.92),h.y),h.y<.34?vec3(.88,.3,.17):h.y<.7?vec3(.97,.56,.18):vec3(.98,.78,.3),leaf);
  col=mix(col,vec3(1.),snow);N=vec3(0.,1.,0.);
 }
 uv=(light*vec4(pos,1.)).xyz*.5+.5;
 gl_Position=view*vec4(pos,1.);
}`
const fs=`#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 pos,N,col,uv,localPoint;
in float mode;
flat in float own;
out vec4 color;
uniform vec4 season;
uniform float plant;
uniform vec3 sun,cam;
uniform float time;
uniform sampler2DShadow shadow;
uniform vec4 rip[8];
uniform vec3 islet,drop;
uniform float mood,ghost;
uniform vec3 sky[7];
uniform vec3 air;
// Colors of the hour: four sea tones, wave light, then a tint and lift for everything.
vec3 hour(vec3 c){return c*sky[5]+sky[6];}
// Dusk settles over the whole scene when a stone is let go.
vec3 dusk(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(c,mix(vec3(l),c,.8)*vec3(.71,.69,.9)+vec3(.035,.02,.06),mood);}
float hash(vec2 p){vec3 v=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise(vec2 p){
vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
// Woven light on the water, fixed to the sea while the camera turns.
vec2 cellSeed(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.xx+p3.yz)*p3.zy);
}
float caustic(vec2 p,float t){
 vec2 q=p*vec2(.79,.887)+vec2(-.067,.033)*t;
 vec2 s=q;
 q+=.144*sin(vec2(s.y*2.69+s.x*.68,s.x*2.46-s.y*.64)+vec2(t*.28,t*.27));
 q+=.068*sin(vec2(s.y*5.6+s.x*2.27,s.x*4.83-s.y*2.6)+vec2(-t*.41,t*.31));
 q+=.032*sin(vec2(s.x*8.77+s.y*5.1,s.y*9.2-s.x*3.23)+t*.44);
 vec2 cell=floor(q),f=fract(q);
 vec3 d=vec3(9.);
 float phase=t*.37;
 for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
   vec2 k=vec2(float(i),float(j)),r=cellSeed(k+cell);
   vec2 v=k+.5+.51*(r-.5)+.151*sin(6.283*r.yx+vec2(phase,phase*.84))-f;
   float b=dot(v,v);
   d=vec3(min(d.x,b),min(d.y,max(d.x,b)),min(d.z,max(d.y,b)));
 }
 vec2 edge=(d.yz-d.xx);
 float aa=clamp(length(fwidth(s)),.001,.13);
 float spread=.003+aa*aa*.4;
 vec2 light=exp(-edge*edge/spread)*.65*sqrt(.003/spread)+.35*exp(-edge*edge/.047);
 float ripple=.64+.19*sin(p.y*2.93+1.84*p.x-t*.61)+.16*sin(p.y*3.19-p.x*3.12+t*.45);
 return (light.x+.77*light.y)*ripple;
}
float hash31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float noise3(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);
 return mix(mix(mix(hash31(i),hash31(i+e.yxx),f.x),mix(hash31(i+e.xyx),hash31(i+e.yyx),f.x),f.y),mix(mix(hash31(i+e.xxy),hash31(i+e.yxy),f.x),mix(hash31(i+e.xyy),hash31(i+e.yyy),f.x),f.y),f.z);}
float cloud(vec3 p){return noise3(p)*.53+noise3(p*2.07+7.)*.29+noise3(p*4.31+3.)*.18-.5;}
// Distance to the nearest scattered grain, and a number that belongs to it.
vec2 grain3(vec3 p){
 vec3 c=floor(p);vec2 best=vec2(9.);
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){
  vec3 q=c+vec3(i,j,k);float d=length(q+vec3(hash31(q+.3),hash31(q+17.7),hash31(q+41.1))-p);
  if(d<best.x)best=vec2(d,hash31(q+71.9));
 }
 return best;}
float vein(float v,float w){return 1.-smoothstep(w*.3,w+fwidth(v),abs(v));}
float wavy(vec3 p){return sin(p.x*4.1+p.z*2.3)*.5+sin(p.y*5.3-p.x*2.7)*.3+sin(p.z*6.1+p.y*3.1)*.2;}
// Shallow dimples of the basalt, placed by hand away from the face.
const vec4 pits[12]=vec4[12](vec4(-.62,.55,.56,.13),vec4(-.3,.78,.55,.09),vec4(.35,.74,.57,.12),vec4(.66,.42,.62,.08),vec4(.82,.12,.55,.12),vec4(-.85,.1,.5,.1),vec4(-.55,-.6,.58,.11),vec4(.5,-.62,.6,.09),vec4(.02,.62,.78,.07),vec4(-.9,.3,-.2,.13),vec4(.7,.4,-.6,.14),vec4(0,.5,-.86,.13));
vec3 stone(int k,vec3 p){
 vec3 q=p+40.;float w=wavy(p),m=cloud(q*2.6),fine=cloud(q*19.),dust=noise3(q*74.)-.5;
 dust*=1.-smoothstep(.35,1.,length(fwidth(p))*74.);
 vec3 c;
 if(k<7){
  float t;
  if(k==0){t=p.y/.51;float v=t+p.x*.85+.17*m+.05*fine;c=mix(vec3(.961,.894,.796),vec3(.859,.655,.443),.58*vein(v+.04,.085)+.32*vein(v-.13,.035)+.16*vein(v+.3,.02));}
  else if(k==1){t=p.y/.83;float v=t+p.x*.85+.16*m+.05*fine;c=mix(vec3(.286,.325,.396),vec3(.902,.859,.808),.88*vein(v+.43,.09)+.4*vein(v+.24,.03)+.3*vein(v+.6,.015));}
  else if(k==2){t=p.y/.61;c=mix(vec3(.867,.584,.31),vec3(1.,.859,.576),.56*vein(t-.62*p.x-.2*m-.25,.13)+.38*vein(t-.66*p.x-.16*m+.25,.1)+.25*vein(t-.6*p.x-.18*m-.02,.03));}
  else if(k==3){c=mix(vec3(.302,.298,.345),vec3(.17,.175,.21),.42*smoothstep(-.12,.26,cloud(q*6.)));}
  else if(k==4){vec2 g=grain3(vec3(p.x*6.+.9*p.y,p.y*13.,p.z*6.)+40.);c=mix(vec3(.867,.529,.365),vec3(1.,.898,.71),g.y<.42?.78*(1.-smoothstep(.16,.25,g.x+.12*fine)):0.);}
  else if(k==5){t=p.y/.54;c=mix(vec3(.569,.639,.608),vec3(.682,.812,.259),.9*smoothstep(.12,.5,t+.55*m+.16*fine));}
  else{t=p.y/.6;c=mix(vec3(.91,.69,.667),vec3(.973,.902,.855),.64*vein(t+.5*p.x+.2*m+.1,.1)+.36*vein(t+.5*p.x+.15*m-.3,.04));}
  return c*(1.+.14*fine+.05*m)+.035*dust;
 }
 if(k==15)return mix(vec3(.98,.27,.33),vec3(1.,.38,.41),clamp(.5+.55*w+.9*m,0.,1.))*(1.+.13*fine)+.05*dust;
 if(k==7){
  c=mix(vec3(.42,.435,.478),vec3(.49,.506,.549),clamp(.5+.6*wavy(p*1.3),0.,1.))*(1.+.2*fine);
  vec3 r=normalize(p);
  for(int i=0;i<12;i++){
   vec3 e=r-pits[i].xyz;float d=length(e)/pits[i].w+.5*fine,up=e.y/pits[i].w;
   c=mix(c,vec3(.325,.337,.376)*(1.-.12*up),.85*(1.-smoothstep(.62,.92,d)));
   c+=.075*(1.-smoothstep(0.,.17,abs(d-1.)))*smoothstep(.1,-.8,up);
  }
  return c+.05*dust;
 }
 if(k==8){
  c=mix(vec3(.87,.858,.843),vec3(.925,.91,.89),clamp(.5+.6*w,0.,1.))*(1.+.09*fine);
  vec2 g=grain3(p*6.4+40.);float face=p.z>0.?clamp(2.5-2.*length(vec2(p.x/.42,(p.y+.05)/.24)),0.,1.):0.;
  vec3 dot3=g.y<.13?vec3(.62,.635,.67):g.y<.27?vec3(.9,.73,.68):vec3(1.);
  if(g.y<.45)c=mix(c,dot3*(1.+.12*fine),.85*(1.-face)*(1.-smoothstep(.13,.19,g.x+.28*fine)));
  return c+.05*dust;
 }
 if(k==9){
  float v=p.x*.8+p.y*1.1+w*.42+.05*m+.035*fine,u=p.y-p.x*.6+w*.3+.06*m+.03*fine;
  c=mix(vec3(.969,.957,.937),vec3(.875,.871,.875),clamp(.5+.5*w+.7*m,0.,1.));
  c=mix(c,vec3(.78,.79,.82),.5*vein(v-.12,.11));
  c=mix(c,vec3(.52,.54,.59),max(max(.85*vein(v-.12,.024+.02*m),.62*vein(v+.47,.016)),max(.42*vein(u+.1,.014),.3*vein(u-.31+.1*m,.008))));
  return c+.012*dust;
 }
 if(k==10){
  float v=(p.y+wavy(vec3(p.x,0.,p.z))*.07+.03*m)*15.+p.x*1.6,h=.5+.5*sin(v*.37+1.);
  c=mix(vec3(.937,.788,.565),vec3(.847,.604,.384),.85*(.5+.5*sin(v)));
  c=mix(c,vec3(.753,.435,.29),h>.72?(h-.72)*2.6:0.);
  c*=1.+.045*sin(v*4.3+3.*m)+.03*sin(v*9.7+5.*m);
  return c*(1.+.12*fine)+.085*dust;
 }
 if(k==11){
  float x=wavy(vec3(p.x*1.2,p.y*1.2,p.z)),v=p.x*.7-p.y+x*.36+.05*m+.03*fine;
  c=mix(vec3(.941,.702,.706),vec3(.984,.863,.847),clamp(.5+.6*x+.6*m,0.,1.));
  c=mix(c,vec3(1.,.957,.941),max(max(.45*vein(v,.075),.9*vein(v,.022)),.35*vein(v+.33+.12*m,.01)));
  return c*(1.+.05*fine)+.012*dust;
 }
 if(k==12){
  float v=p.y*1.5+p.x*.75+.16*sin(p.x*3.1+p.z*2.)+.07*sin(p.x*7.+p.y*3.)+.05*m;
  c=mix(vec3(.639,.875,.753),vec3(.435,.78,.616),clamp(.5+.55*sin(v*2.3+.4)+.5*m,0.,1.));
  return mix(c,vec3(.89,.969,.91),max(max(.32*vein(v-.62,.13),.42*vein(v-.62,.035)),max(.22*vein(v+.42,.09),.3*vein(v+.42,.02))));
 }
 if(k==13){
  float v=p.y*1.2-p.x*.6+.12*sin(p.x*3.4+p.z*2.)+.05*m+.02*fine;
  c=mix(vec3(.624,.502,.824),vec3(.851,.776,.953),clamp(.5+.62*sin(v*2.1+.7)+.5*m,0.,1.));
  c=mix(c,vec3(.96,.933,.992),max(max(.3*vein(v-.42,.07),.75*vein(v-.42,.02)),max(.55*vein(v-.55,.012),.3*vein(v+.25+.1*m,.009))));
  return c*(1.+.06*fine)+.012*dust;
 }
 float v=p.x*.7+p.y+w*.4-.1+.05*m+.03*fine;vec2 g=grain3(p*13.+40.);
 c=mix(vec3(.184,.373,.682),vec3(.29,.514,.812),clamp(.5+.6*w+1.1*m,0.,1.))*(1.+.16*fine);
 c=mix(c,vec3(.859,.91,.969),max(.28*vein(v,.07),.62*vein(v,.02)));
 if(g.y>.86)c=mix(c,vec3(.96,.8,.42)*(1.+.3*fine),1.-smoothstep(.22,.31,g.x+.35*fine));
 return c+.02*dust;
}
// The season is only a change of colour: blossom or red leaves on the round trees, snow on all that faces up.
vec3 dressed(vec3 hue,vec3 n){
 float L=dot(hue,vec3(.3,.59,.11)),green=(1.-own)*step(hue.r+.02,hue.g)*step(hue.b*1.25,hue.g),crown=max(plant,step(5.9,mode)*step(mode,6.95));
 float fir=green*step(hue.r,hue.b),pink=crown*step(.9,hue.r)*step(.5,hue.g)*step(.5,hue.b),fruit=crown*step(.95,hue.r)*step(hue.b,.3),leafy=crown*max(green*(1.-fir),pink),low=green*(1.-crown);
 float fine=noise3(localPoint*5.3)-.5,v=clamp(smoothstep(.5,.86,L)+.5*fine,0.,1.);
 vec3 c1=hue,c3=hue,c4=hue;
 c1=mix(c1,hue*vec3(.99,1.035,.96),low);c1=mix(c1,mix(vec3(.97,.60,.70),vec3(1.,.86,.89),v),max(leafy,fruit));
 float k=pink>.5||plant>.5?0.:floor(fract(mode)*3.5);
 vec3 a=k<.5?vec3(.80,.24,.15):k<1.5?vec3(.89,.46,.13):vec3(.92,.66,.16),b=k<.5?vec3(.98,.50,.27):k<1.5?vec3(1.,.70,.30):vec3(1.,.87,.42);
 c3=mix(c3,pos.y>.68||mode>.5?mix(vec3(.84,.50,.20),vec3(.98,.76,.36),v):mix(hue,vec3(1.13,1.05,.56)*L,.72),low);c3=mix(c3,mix(a,b,v),max(leafy,fruit*.6));
 c4=mix(c4,vec3(.78,.93,.88)*L,.55*max(low,max(leafy*(1.-pink),fir)));c4=mix(c4,vec3(.90,.84,.89),.7*pink);
 // Snow lies whole over the ground and ends in a clean line before the water. The way to the pier is swept, and the roof has a cover of its own.
 vec2 u=pos.xz/vec2(9.2,6.9);float a9=atan(u.y,u.x),far=length(u)/(1.+.016*sin(a9*3.+.3)+.013*cos(5.*a9-.5)+.006*sin(9.*a9))+.012*sin(a9*9.)+.008*sin(a9*17.+1.);
 float beach=step(pos.y,.56)*step(mode,.5)*step(far,1.),snow=smoothstep(.3,.62,n.y+.35*fine);
 snow=mix(snow,1.-smoothstep(.875,.905,far),beach*step(.3,pos.y));snow*=1.-beach*step(pos.y,.3);
 snow*=1.-step(mode,.5)*step(distance(hue,vec3(1.,.906,.718)),.02);
 if(mode<.5&&abs(pos.x+.78)<2.5&&abs(pos.z+1.86)<1.75&&pos.y>.95)snow=0.;
 if(mode<.5&&pos.z>4.7&&abs(pos.x)<1.&&far>.8)snow*=smoothstep(.34,.46,abs(pos.x)+.12*fine);
 if(mode>2.5&&mode<3.5)snow=0.;
 c4=mix(c4,vec3(.895,.932,.968)*(1.+.05*(noise(pos.xz*.6)-.5)),snow*.97);
 float on=dot(season,vec4(1.));
 return hue*(1.-on)+c1*season.x+hue*season.y+c3*season.z+c4*season.w;
}
float shadowed(float bias){
if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))<.01)return 1.;
float a=0.;
for(int i=0;i<16;i++){float f=float(i);float b=f*2.4;
a+=texture(shadow,vec3(uv.xy+vec2(cos(b),sin(b))*sqrt(f)*.00113,uv.z-bias));}
return a/16.;
}
void main(){
 // Seen through a roof or a tree, the pebble shows as a soft dotted shape.
 if(ghost>0.){if(mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<.5)discard;color=vec4(1.,.985,.93,1.);return;}
 if(mode>6.96&&mode<7.5){color=vec4(dusk(hour(col)),1.);return;}
 if(mode>3.5&&mode<4.5){
 vec2 p=pos.xz;float t=time*.2;
 vec2 u=p/vec2(9.2,6.9);float a=atan(u.y,u.x);
 float dist=length(u)/(1.+.016*sin(a*3.+.3)+.013*cos(5.*a-.5)+.006*sin(9.*a));
 float wave=noise(p*2.+t*.24)*.052+.021*sin(a*26.+t*3.);
 float d=dist+wave;
 // Close to the island the tones roll in soft bands. Farther out they break into uneven patches,
 // so a wide view never shows the same stripe twice.
 float open=smoothstep(1.5,3.1,d);
 vec2 lay=mat2(.86,.51,-.51,.86)*p;
 float patchy=noise(lay*vec2(.095,.075)+t*.03)*.5+noise(lay.yx*vec2(.17,.21)+vec2(11.,4.)-t*.04)*.32+noise(p*.43+7.)*.18;
 vec3 sea=mix(sky[0],sky[1],.56+.42*mix(sin(p.y*.49+p.x*.14),clamp((patchy-.5)*5.4,-1.,1.),open));
 sea=mix(sea,sky[2],.7*(1.-smoothstep(1.,1.97,d)));
 sea=mix(sea,sky[3],1.-smoothstep(1.03,1.31,d));
 sea=mix(sea,vec3(.94,1.,.972),1.-smoothstep(1.044,1.078,d));
 sea+=vec3(.048,.03,.02)*(noise(p*.91+t*.175)-.5)*2.;
 float surf=abs(d-1.145-.035*sin(t*2.7+a*7.));
 sea+=.157*(1.-smoothstep(.003,.012,surf))*smoothstep(.4,.55,noise(p*1.23));
 vec2 b=p*vec2(1.3,3.7);b.x+=.37*sin(b.y*.95+t);b.y+=.26*sin(p.x*3.+t);
 float w=noise(b+vec2(0,t*.32));
 // Slow swell with soft-edged light, so the water drifts instead of flickering.
 sea*=1.+.028*(1.-.7*open)*sin(p.y*.72+p.x*.21+t*2.1+1.4*sin(p.x*.17-t*.8));
 sea+=sky[4]*.05*smoothstep(.6,.9,w);
 vec2 bent=p+.073*sin(vec2(2.35*p.y,2.51*p.x)+time*.4)+.042*sin(p.yx*4.6-time*.5);
 // The weave stretches and tightens across the open sea instead of repeating at one size.
 bent+=open*2.6*(vec2(noise(lay*.19+3.),noise(lay*.19+vec2(21.,8.)))-.5);
 float lace=caustic(bent,time*.75);
 // The weave thins out into deeper water and fades at the sand, so the sea stays clear.
 lace*=(.62+.38*noise(p*.42+time*.03))*smoothstep(1.03,1.2,d)*mix(1.,.3+1.15*smoothstep(.25,.75,noise(lay*vec2(.14,.1)+vec2(5.,17.)+time*.012)),open);
 sea+=sky[4]*(vec3(.25,.13,.11)*lace+.25*pow(max(0.,lace-.5),2.));
 if(islet.z>0.){
 vec2 q=(p-islet.xy)/vec2(1.72,1.36);float b2=atan(q.y,q.x);
 float e=length(q)/(1.+.045*sin(b2*3.+.3)+.041*cos(5.*b2-.5)+.014*sin(9.*b2))+wave*1.6;
 sea=mix(sea,vec3(.56,.954,.918),1.-smoothstep(1.1,1.75,e));
 sea=mix(sea,vec3(.94,1.,.972),1.-smoothstep(1.1,1.2,e));
 }
 for(int i=0;i<8;i++){
 vec4 r=rip[i];if(r.w<=0.||r.z>1.6)continue;
 float far=length(p-r.xy),fade=r.w*(1.-r.z/1.6);
 for(int j=0;j<2;j++){float R=(r.z-float(j)*.2)*1.55;if(R>0.)sea+=.42*fade*(1.-smoothstep(0.,.075+.05*r.z,abs(far-R)));}
 }
 sea*=1.-.3*drop.z*(1.-smoothstep(.12,.42,length((p-drop.xy)*vec2(1.,1.15))));
 // High summer: a deeper blue, and the sun breaking on the water. Winter takes the warmth out of it.
 if(season.y>0.){
  sea=mix(sea,(sea-vec3(dot(sea,vec3(.3,.59,.11))))*1.22+dot(sea,vec3(.3,.59,.11))+vec3(-.015,.0,.012),season.y);
  vec2 q=p*1.55,c=floor(q);float h=hash(c+5.),f=max(0.,sin(time*(1.1+h)+h*40.));vec2 e=abs(q-c-.5-.4*(vec2(hash(c+13.),hash(c+31.))-.5));
  sea+=season.y*step(.74,h)*pow(f,7.)*smoothstep(1.1,1.3,d)*(1.-smoothstep(.0,.16,sqrt(e.x*e.y)*1.9+.22*(e.x+e.y)));
 }
 sea=mix(sea,mix(vec3(dot(sea,vec3(.3,.59,.11))),sea,.74)*vec3(.95,.99,1.05),season.w);sea=mix(sea,sea*vec3(.93,.97,1.),season.z);
 if(dist<1.8)sea*=mix(vec3(.49,.82,.876),vec3(1.),shadowed(.0035));
 color=vec4(dusk(hour(sea)),1.);return;
 }
 int kind=mode>1.295&&mode<1.5?int(floor((mode-1.3)/.0125+.5)):-1;
 vec3 hue=col;if(kind>=0)hue=stone(kind,col);
 vec3 n=normalize(N);float l=dot(n,sun);if(season!=vec4(0.)&&mode<7.5)hue=dressed(hue,n);
 float vis=shadowed(.0014+.0027*(1.-max(0.,l)));
 float bright=.774+.112*n.y+.215*max(l,0.)*vis-.114*(1.-vis);
 vec3 paint=mix(vec3(dot(hue,vec3(.3,.59,.11))),hue,air.x);
 vec3 base=paint*bright+(.069*vec3(.35,.66,1.))*(1.-vis*max(l,0.));
 base+=.071*pow(max(0.,dot(n,normalize(cam+sun))),23.)*vis;
 base+=.061*pow(1.-clamp(dot(n,cam),0.,1.),3.)*max(0.,n.y+.3);
 if(mode>1.015&&mode<1.15){
   vec2 surf=vec2(localPoint.x+.48*localPoint.z,localPoint.y-.32*localPoint.z);
   float grain=noise(surf*96.)-.5;
   float detail=1.-smoothstep(1.06,2.81,length(fwidth(surf))*69.);
   if(mode<1.055){
    base+=detail*(.066*grain+.029*(noise(surf*53.)-.5)); 
   }else{
    base=base*vec3(1.04,1.02,.97)+.054*grain*detail;
    base+=.022*detail*sin(surf.x*292.)*cos(surf.y*231.);
   }
  }
  // Polished stone: a clear glow from within, a soft window light and a bright rim.
  if(kind==12){
   float rim=pow(1.-clamp(dot(n,cam),0.,1.),2.2);
   base=mix(base,hue*1.03,.3);
   base+=vec3(.05,.10,.08)*rim+hue*.07*smoothstep(.2,-.8,n.y);
   vec3 h1=normalize(cam+sun),h2=normalize(cam+normalize(vec3(.75,.55,.6)));
   base+=.46*smoothstep(.972,.996,dot(n,h1))*vis+.12*pow(max(0.,dot(n,h1)),20.);
   base+=.06*smoothstep(.95,.995,dot(n,h2));
  }
  // Pressed sand: warm dough with fine grains, darker and paler ones, and here and there one that catches the light.
  if(mode>1.21&&mode<1.23){
   vec3 g1=vec3(localPoint.x,localPoint.y,localPoint.z);vec2 a=grain3(g1*31.+7.),b=grain3(g1*50.+31.);
   float d1=1.-smoothstep(.12,.34,a.x),d2=1.-smoothstep(.12,.34,b.x),soft=noise(vec2(localPoint.x+.48*localPoint.z,localPoint.y-.32*localPoint.z)*17.)-.5;
   base=hue*(.83+.22*max(0.,l)*mix(.45,1.,vis)+.075*n.y);
   base*=1.+.05*soft;
   if(hue.r>.6)base*=1.+(d1*(a.y<.45?-.2:.19)+d2*(b.y<.45?-.15:.14))*vec3(.6,1.,1.35);
   if(hue.r>.6)base+=d1*step(.84,a.y)*vis*.24*vec3(1.,.95,.8);
   base+=.05*pow(max(0.,dot(n,normalize(cam+sun))),14.)*vis;
  }else if(mode>1.205&&mode<1.29){
   float glaze=pow(max(0.,dot(n,normalize(cam+sun))),36.);
   float gloss=mix(.057,.11,smoothstep(.28,.66,hue.g));
   base=hue*(.811+.148*max(0.,l)+.09*n.y)+gloss*vis*glaze+vec3(.023,.019,.011);
  }
 base=mix(base,((base-vec3(dot(base,vec3(.3,.59,.11))))*1.07+dot(base,vec3(.3,.59,.11)))*mix(vec3(.86,.88,.96),vec3(1.07,1.045,.98),vis),season.y);
 // Window panes light up after dark.
 float pane=air.y*(1.-smoothstep(.0,.03,distance(hue,vec3(.463,.784,.839))));
 color=vec4(dusk(mix(hour(base),vec3(1.,.80,.46),pane)),1.);
}`
const HOURS={
 day:[[.18,.73,.80],[.42,.87,.89],[.50,.905,.895],[.77,.97,.93],[.9,.9,.9],[1.012,1.008,.99],[0,0,0],[.88,0,1.024]],
 dusk:[[.37,.50,.70],[.70,.64,.74],[.78,.71,.74],[.97,.86,.78],[1.25,.88,.58],[1.07,.90,.85],[.03,.01,.02],[.86,.55,.68]],
 night:[[.15,.34,.52],[.23,.45,.62],[.30,.54,.67],[.50,.69,.76],[.55,.66,.78],[.70,.77,.95],[0,0,.01],[.78,1,1.024]]
};
let sky=HOURS.day,skyFrom=HOURS.day,skyTo=HOURS.day,skyAt=-1e4;
const blend=(a,b,u)=>a.map((row,i)=>row.map((v,j)=>mix(v,b[i][j],u)));
function setSky(a,b,u,now){
 const next=blend(HOURS[a],HOURS[b],u);
 if(String(next)===String(skyTo))return;
 skyFrom=sky;skyTo=next;skyAt=now?-1e4:performance.now();changed=true
}
function stepSky(ts){
 if(sky===skyTo)return;
 const u=clamp((ts-skyAt)/1600,0,1);sky=u===1?skyTo:blend(skyFrom,skyTo,u*u*(3-2*u));
 lightCam=basis(-.978,sky[7][2]);lm=matrix(lightCam,.077,.077,0,0);dirty=changed=true
}
// The season, brought in slowly.
const SEASONS=['spring','summer','autumn','winter'],FALLS=[190,0,110,380];
let season=[0,0,0,0],seasonTo=season,none4=[0,0,0,0];
function setSeason(s,now){seasonTo=SEASONS.map(n=>+(n===s));const i=grown.indexOf(MAN);if(i>=0!==!!seasonTo[3]){i>=0?grown.splice(i,1):grown.push(MAN);grid9=null}if(now)season=seasonTo}
function stepSeason(dt){if(season===seasonTo)return;const e=min(1,dt*.9);season=season.map((v,i)=>v+clamp(seasonTo[i]-v,-e,e));if(season.every((v,i)=>v===seasonTo[i]))season=seasonTo;}
function basis(yaw,el){
 let front=[sin(yaw)*cos(el),sin(el),cos(yaw)*cos(el)],right=[cos(yaw),0,-sin(yaw)];return [right,cross(front,right),front]
}
// Far is how deep the view reaches. The island view needs more, so the sea never ends at a low angle.
function matrix(b,w,h,cx,cy,far=51){
 return [...axis.flatMap((_,i)=>[b[0][i]*w,b[1][i]*h,-b[2][i]/far,0]),cx,cy,0,1]
}
let changed=true,can,g,main,depth,buf,ind,fb,lightCam=basis(-.978,1.024),lm=matrix(lightCam,.077,.077,0,0),dirty=true;
// When it last drew, and whether the phone has taken its drawing away, as it may do to save power.
let seen=0,gone=false,looks0=null,watched=false;
function setup(canvas){
 can=canvas;uni.clear();g=can.getContext('webgl2',{antialias:true,alpha:false,preserveDrawingBuffer:true});
 if(g?.isContextLost())g=null;if(!g)return;
 function prog(frag){
 let p=g.createProgram();for(let [mode,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,frag]]){
 let sh=g.createShader(mode);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(p,sh)}
 g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p));return p}
 main=prog(fs);depth=prog('#version 300 es\nprecision highp float;void main(){}');
 g.enable(g.DEPTH_TEST);buf=g.createBuffer();ind=g.createBuffer();
 g.bindBuffer(g.ARRAY_BUFFER,buf);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ind);
 for(let k=0;k<4;k++){g.enableVertexAttribArray(k);g.vertexAttribPointer(k,k==3?1:3,g.FLOAT,false,40,k*12)}
 let tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);
 g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,2048,2048,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);
 for(let [key,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,key,v);
 fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tex,0);
 g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null);
}
function picnic(){
 group([0,.031,0],-.075,()=>{
 box('#fff3c6',0,-.01,0,2.061,.058,1.491,.045);
 for(let i=0;i<9;i++)for(let j=0;j<7;j++)if(i%2||j%2)box(i%2&&j%2?'#ff715d':'#ffac91',(i-4)*.227,.02,(j-3)*.211,.228,.012,.211,0);
 box('#cc8145',.41,.26,-.199,.736,.445,.52,.068);
 ring('#a85e37',[.41,.487,-.199],.264,.036,true);box('#f2ba6a',.41,.459,-.199,.803,.1,.559);
 for(let i=0;i<4;i++)box('#efa659',.41,.136+.067*i,-.199,.759,.03,.54,.013);
 ball('#ffaf42',-.332,.106,.083,.345,.08,.349);ball(cream,-.332,.143,.083,.329,.072,.328);
 for(let k=0;k<3;k++)ball(k==2?red:'#ff9e2b',-.339+cos(k*2.09)*.151,.275,.064+sin(k*2.09)*.135,.121);
 cyl('#437abf',.308,.035,.327,.113,.229,.125);cyl('#823e22',.308,.262,.327,.1,.01)
 })
}
function parasol(){
 cyl(wood,0,-.02,0,.055,2.24);
 for(let i=0;i<10;i++){
 let co=rgb(i%2===0?white:style.stripe||'#ffaa29');
 grid(6,7,(u,v)=>{let a=TAU*(i+u)/10,r=v*1.193;vtx([r*cos(a),2.25-.532*v**1.6-.121*(1-abs(2*u-1)**2)*v**8,r*sin(a)],unit([v*cos(a)*.7,1,v*sin(a)*.7]),co)})
 }ball(cream,0,2.27,0,.087)
}
function easel(){
 for(let i of [-1,1])tube(wood,[i*.43,0,.19],[0,1.51,0],.053);
 tube(wood,[0,0,-.498],[0,1.51,0],.055);
 group([0,.97,.129],tilt(-.136),()=>{
 box(oak,0,-.463,.025,1.191,.106,.231);
 box(cream,0,0,0,1.056,.871,.115);
 box('#8dd6fd',0,0,.063,.916,.743,.028);
 ball('#ffbb32',.203,.162,.098,.112,.112,.028);
 ball('#59b672',-.113,-.164,.092,.334,.197,.021);
 ball('#287ea1',0,-.263,.111,.457,.104,.021)
 })
}
function cafe(){
 cyl(wood,0,0,0,.097,.694);cyl(oak,0,.62,0,.691,.134,.69,30);
 for(let s of [-1,1]){
 cyl(cream,s*.361,.75,0,.128,.218,.151);cyl(dark,s*.361,.968,0,.124,.009);
 ring(cream,[s*.509,.864,0],.075,.024,true,12);
 cyl(wood,s*.821,0,.536,.087,.422);cyl(oak,s*.821,.411,.536,.314,.116)}
}
function music(){
 box(wood,0,.289,0,1.271,.577,.617,.077);box('#f7b259',0,.55,0,1.341,.134,.664,.052);
 cyl('#242e44',-.079,.599,0,.296,.061);cyl('#ffb233',-.079,.657,0,.092,.016);
 for(let i of [-1,1]){ball('#4b3931',i*.354,.271,.299,.201,.204,.052);ring('#da864d',[i*.354,.271,.342],.147,.019,true,14)}
}
function lantern(){
 cyl('#834a2e',0,0,0,.06,1.429);ball('#ffce52',0,1.555,0,.206,.241,.206);cyl('#286769',0,1.74,0,.268,.251,.019)
}
const CHEST=[0,0,0];
function chest(){
 group(CHEST,-.28,()=>{
  box('#b8672f',0,.2,0,.86,.4,.56,.05);box('#d18443',0,.49,0,.9,.22,.6,.1);
  for(const x of [-.3,.3]){box('#f7c548',x,.2,0,.1,.43,.6,.03);box('#f7c548',x,.49,0,.1,.25,.64,.05)}
  box('#f7c548',0,.38,.3,.2,.2,.06,.03);ball('#7a451f',0,.37,.335,.035)
 },1.2,0)
}
// Three shrinking hops, a rest, then again: [height, squash].
function tent(){
 const linen='#ffcd7b',hemp='#ad6f3f'
 for(let side of [-1,1]){
  group([0,2.296,0],roll(side*1.018),()=>box(side<0?'#ffe097':'#efa952',-side*1.359,0,0,2.736,.108,2.478,.042))
  for(const z of [-1.23,1.23])tube(hemp,[side*1.456,.042,z],[-side*.31,2.783,z],.071,.076)
  for(let z of [-.83,.83]){tube(cream,[side*.759,1.194,z],[side*1.827,.14,z],.018);cyl(hemp,side*1.815,0,z,.052,.243)}
 }
 for(let i=0;i<2;i++){
  const c=rgb(i?linen:'#7f452f')
  grid(1,2,(u,v)=>vtx([(u-.5)*(1-v)*2.794,2.217*v+.032,i?-1.169:.81],[0,0,i?-1:1],c))
 }
 for(let s of [-1,1]){
  const c=rgb('#ffdb8d');grid(1,2,(u,v)=>vtx([s*(1-v)*(1.38-.54*u),2.198*v+.031,1.173],[0,0,1],c))
 }
 tube(hemp,[0,2.36,-1.37],[0,2.36,1.37],.078)
 box('#e08936',0,.21,1.017,1.337,.393,.586,.176);box('#f8d782',0,.24,1.132,.328,.385,.552,.139)
 ring(cream,[0,2.431,1.233],.13,.042,true,16)
}
function hydrangea(){
 cyl('#d57640',0,0,0,.276,.433,.384);cyl(oak,0,.358,0,.415,.095)
 for(let j=0;j<7;j++)ball('#4eaa46',.282*cos(j),.49,.282*sin(j),.183,.118,.174)
 for(let j=0;j<6;j++)ball(j%2?'#9c9def':'#728edd',.207*cos(j),.749+.128*sin(j*3),.222*sin(j),.214,.185,.204)
}
function fire(){
 for(let j=0;j<9;j++)ball('#9c9385',.461*cos(j*TAU/9),.093,.461*sin(j*TAU/9),.147,.114,.147)
 for(let s of [-1,1])tube(wood,[-.29,.181,s*.206],[.29,.19,-s*.206],.109)
 for(let i=0;i<5;i++){let a=i*2.39,h=.54+.422*cos(i*.92);tube(i%2?'#ff7b26':'#ffb122',[.188*cos(a),.246,.189*sin(a)],[.137*sin(a),.348+h*.703,0],.215,.014)}
}

const radius=[.761,.596,.935,.425,1.014,.605,.348,.602,.512,.397,.523,1.176,.3]
const objectTall=[1.018,2.522,1.115,.348,.682,2.275,1.392,.726,1.454,1.06,.916,2.119,1.99]
function lectern(){cyl('#8a5631',0,0,0,.36,.07,.31,24);cyl('#a5683c',0,.05,0,.09,.62,.078,18)}
function scroll(){
 lectern();group([0,.86,0],tilt(.66),()=>{
  box('#8a5631',0,-.12,0,.62,.06,.72,.03);
  const paper=rgb('#fff3d6');grid(18,2,(u,v)=>{const z=mix(-.6,.6,v),y=.05-.07*sin(PI*v);vtx([mix(-.46,.46,u),y,z],unit([0,1,.22*cos(PI*v)]),paper)});
  for(const s of [-1,1]){tube('#f3dfb2',[-.47,.05,s*.62],[.47,.05,s*.62],.1,.1,20);tube('#a5683c',[-.6,.05,s*.62],[.6,.05,s*.62],.058,.058,14);for(const x of [-1,1])ball('#ffc64a',x*.63,.05,s*.62,.075,.085,.085,14)}
  for(let i=0;i<4;i++)box('#c9a86f',i===3?-.12:0,.006+.012*abs(i-1.5),-.3+i*.17,i===3?.36:.6,.012,.034,0);
  ball('#e4574c',.25,.03,.27,.085,.03,.085,16)
 })
}
// Put the props and the pebble on a finished island. Each prop keeps its vertex range so it can be dragged.
// The couple's flag: their two colours, met in the shape they chose.
function flag(shape,turn){
 const mine=rgb(turn?'@1':'@0'),hers=rgb(turn?'@0':'@1'),top=4.4,tall=1.3;
 for(const [x,z,q] of [[0,0,.3],[.26,.1,.17],[-.25,.12,.15],[.02,.27,.15]])ball(q>.2?'#a9adb6':'#c3c6cd',x,.06,z,q,q*.62,q*.9,12,.8);
 cyl('#fff6e2',0,.05,0,.07,top,.055,18);ball('#ffc64a',0,top+.13,0,.12,.12,.12,16);
 // Cut out in the very shape of our theme, a little long, since it is mostly seen from above. Every patch is a map from a square to the cloth, x from the pole and y from its top.
 const cloth=(map,c,lift=0,h=22,w=36)=>{for(const side of [1,-1])grid(h,w,(u,v)=>{const [x,y]=map(u,v),k=min(1,max(0,x/2)),n=unit([-.16*cos(x*2.7+.5)-.3,1,.45]);
  vtx([.04+x,top-.08-y*tall-.1*k*k,.13*sin(x*2.7+.5)*pow(k,.7)+side*(.012+lift)],n,c)})};
 const round=(x,y,f)=>(u,v)=>{const p=f(u*TAU);return[x+p[0]*v,y+p[1]*v]},
  love=r=>a=>{const s=sin(a);return[r*s*s*s,-r*(.8125*cos(a)-.3125*cos(2*a)-.125*cos(3*a)-.0625*cos(4*a))]},W=2.05,H=1.36,wav=v=>.13*sin(v*2*TAU);
 // The moon and the heart sit in the middle of a plain flag.
 if(shape==='heart'){cloth((u,v)=>[u*W,v*H],mine);cloth(round(W/2,H*.47,love(.52)),hers,.014,14,60)}
 else if(shape==='moon'){cloth((u,v)=>[u*W,v*H],hers);const r=.5;cloth((u,v)=>{const a=mix(.927,TAU-.927,u),b=mix(1.35,TAU-1.35,u);return[W/2+.06+r*mix(cos(a),.42+.82*cos(b),v),H/2+r*mix(sin(a),.82*sin(b),v)]},mine,.014,10,60)}
 else if(shape==='vw'){const l=v=>W*.5+wav(v);cloth((u,v)=>[u*l(v),v*H],mine);cloth((u,v)=>[l(v)+u*W*.5,v*H],hers)}
 else if(shape==='hw'){const y=x=>-.11*sin(x/W*2*TAU);cloth((u,v)=>[u*W,.14+y(u*W)+v*H*.5],mine);cloth((u,v)=>[u*W,.14+y(u*W)+H*.5+v*H*.5],hers)}
 // Two ribbons, one over the other, each with a notch in its end.
 else if(shape==='h')for(const [c,y] of [[mine,0],[hers,H*.52]])cloth((u,v)=>[u*(W-.3*(1-abs(v*2-1))),y+v*H*.5],c);
 else{cloth((u,v)=>[u*W*.5,v*H],mine);cloth((u,v)=>[W*.5+u*W*.5,v*H],hers)}
}

// ---------- The plan ----------
// The diary's scroll on the lawn rests for now, since the button below leads back. true brings it back.
const SCROLL=false;
const PLAN={scroll:SCROLL,start:[0,1.5],mate:[-1.75,.55],house:[-.68,-1.62],lawn:[6,4],shore:[8,6],walk:[7.42,5.5],dock:{w:.62,from:4.25,to:7.02},
 // Where a coupon may hide: the thing itself, where one stands to rummage, and how close that must be.
 spots:[
  {id:'bench',at:[-4.78,-2.2],stand:[-4.8,-3.1],r:1.05},
  {id:'wood',at:[-.3,-3.2],stand:[-.3,-4.1],r:1.1},
  {id:'bloom',at:[4.2,-2.1],stand:[4.75,-2.9],r:1.05},
  {id:'rocks',at:[5.2,1.72],stand:[6.05,2.0],r:1},
  {id:'rope',at:[.3,4.95],stand:[-.1,5.4],r:.85},
  {id:'bush',at:[-4.1,2.0],stand:[-5.3,2.3],r:1.1}],
 log:[2.6,1.35],flag:[1.3,-1.15],bottle:[-1.6,5.35],post:[0,6.55],mail:[-2.65,-.6],basket:[1.2,2.5],
 trees:[[-3.62,-2.4,.62,0],[-5.0,-.2,.55,0],[3.3,-.4,.5,0],[2.8,2.65,.58,0]]
};
const solids=[...PLAN.trees.map(([x,z])=>[x,z,.2]),[4.2,-2.1,.22],
 [-5.2,-2.2,.3],[-4.78,-2.2,.3],[-4.36,-2.2,.3],[-.78,-3.2,.34],[-.3,-3.2,.34],[.18,-3.2,.34],
 [4.55,1.62,.32],[5.2,1.5,.42],[5.68,1.95,.28],[-4.62,1.95,.42],[-3.62,1.5,.45],[-3.85,2.2,.38],[-4.4,2.62,.36],
 ...(SCROLL?[[2.6,1.35,.3]]:[]),[-2.55,1.35,.32],[1.3,-1.15,.12],[1.2,2.5,.36],[-6.05,-.05,.34],[-2.65,-.6,.2],[.43,4.9,.2]];
const grown=[];
const HOUSE=[-1.92,-2.62,.56,-.62],FAT=.34;
// Slide along whatever is in the way; the shore holds, and only the pier leads out over the water.
function free(x,z){
 const D=PLAN.dock;
 for(let n=0;n<4;n++){
  for(const l of [solids,grown])for(const [a,b,r] of l){const dx=x-a,dz=z-b,d=hypot(dx,dz)||1e-4,q=r+FAT;if(d<q){x=a+dx/d*q;z=b+dz/d*q}}
  const hx=clamp(x,HOUSE[0],HOUSE[2]),hz=clamp(z,HOUSE[1],HOUSE[3]),dx=x-hx,dz=z-hz,d=hypot(dx,dz);
  if(d<FAT){if(d>1e-4){x=hx+dx/d*FAT;z=hz+dz/d*FAT}else{const s=[[x-HOUSE[0],0],[HOUSE[2]-x,1],[z-HOUSE[1],2],[HOUSE[3]-z,3]].sort((a,b)=>a[0]-b[0])[0][1];if(s===0)x=HOUSE[0]-FAT;if(s===1)x=HOUSE[2]+FAT;if(s===2)z=HOUSE[1]-FAT;if(s===3)z=HOUSE[3]+FAT}}
  const e=hypot(x/PLAN.walk[0],z/PLAN.walk[1]);
  if(e>1){if(z>0&&abs(x)<D.w+.12){x=clamp(x,-D.w,D.w);z=min(z,D.to)}else{x/=e;z/=e}}
 }
 return [x,z]
}
const open9=(x,z)=>{const [a,b]=free(x,z);return hypot(a-x,b-z)<.02};
function height(x,z){
 const D=PLAN.dock;if(abs(x)<.86&&z>D.from-.25)return mix(.33,.52,clamp((z-D.from+.25)/.3,0,1));
 const a=Math.atan2(z/4,x/6),e=hypot(x/6,z/4)/blob(a);return mix(.598,.327,clamp((e-.915)/.085,0,1))
}

// ---------- Shapes of this island ----------
const SAND=.327,LAWN=.598;
// A bent sheet with its normals measured from the surface itself.
function sheet(h,w,f,c,face=1){
 const e=.004;grid(h,w,(u,v)=>{const p=f(u,v),a=sub(f(u+e,v),f(u-e,v)),b=sub(f(u,v+e),f(u,v-e));vtx(p,mul(unit(cross(a,b)),face),c(u,v))})
}
const mixc=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
// The sand cookie the sea brings: a leaning oval as plump as our pebbles, with two round eyes pressed in and a few pricks, baked paler in the middle.
const OVAL9=[0.492,0.475,0.452,0.426,0.4,0.378,0.359,0.345,0.335,0.329,0.325,0.327,0.333,0.343,0.357,0.377,0.402,0.434,0.47,0.503,0.525,0.53,0.517,0.491,0.456,0.42,0.387,0.358,0.336,0.318,0.304,0.296,0.291,0.29,0.294,0.301,0.312,0.327,0.348,0.373,0.402,0.433,0.461,0.484,0.5,0.508,0.509,0.504],EYES9=[[-0.067,0.006],[0.219,0.089]],DOTS9=[[0.069,0.207],[-0.061,0.167],[-0.178,0.086],[-0.309,-0.012],[-0.218,-0.039],[-0.053,-0.106],[-0.15,-0.179],[0.121,-0.159],[0.223,-0.059],[0.338,0.068],[0.248,0.211],[0.09,0.008],[-0.361,-0.117],[-0.185,-0.245]];
function shell(who,sand=true,fine=true,lean=.72){
 if(sand)ball('#f3d793',0,.03,.02,.44,.03,.32,22);
 const W=.9,H=1.2,N=OVAL9.length,pale=rgb('#ffca74'),warm=rgb('#f9a440'),toast=rgb('#d8761f'),
  edge=v=>{const x=((v%1)+1)%1*N,i=x|0,f=x-i,q=(1-cos(f*PI))/2;return mix(OVAL9[i],OVAL9[(i+1)%N],q)*W},
  puff=q=>pow(max(0,1-pow(min(1,abs(q)),2.5)),.56),
  far=(x,y)=>{const a=Math.atan2(-y/H,x)/TAU;return hypot(x,y/H)/edge(a)},
  up=(x,y)=>puff(far(x,y))*.25,
  skin=d=>(u,v)=>{const q=edge(v)*u,a=v*TAU;return[q*cos(a),-q*sin(a)*H,puff(u)*d]},
  tone=(u,v)=>{const y=-sin(v*TAU)*u,e=clamp(pow(abs(u),2.4)*.85-y*.62+.12,0,1);return mixc(mixc(pale,warm,min(1,e*1.35)),toast,max(0,e-.62)*1.25)};
 group([0,.345*W*H*cos(lean),0],tilt(-lean),()=>{
  sheet(fine?96:44,fine?20:10,skin(.25),tone,-1);sheet(fine?48:28,8,skin(-.15),()=>toast,1);
  for(const [x,y] of EYES9){const X=x*W,Y=y*W*H,z=up(X,Y);ball('#ffd08a',X,Y-.012,z-.008,.066,.064,.022,20);ball('#6d3816',X,Y,z,.054,.054,.02,20)}
  if(fine)for(const [x,y] of DOTS9){const X=x*W,Y=y*W*H;ball('#dc9a4e',X,Y,up(X,Y)-.004,.0135,.0135,.0075,8)}
 },1,1.22)
}
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
function heap(){ball('#f3d793',0,.035,0,.9,.035,.72,26);for(const [x,y,z,a,l] of [[-.46,0,-.1,.35,.8],[.46,0,-.06,-.4,.85],[.02,.06,-.36,.1,.5],[-.28,.1,.32,-.3,1.15],[.36,.12,.36,.45,1.2],[.02,.3,.02,.05,.95]])group([x,y,z],a,()=>shell(0,false,false,l),.82)}
// A wide woven basket with a checked cloth hanging over its rim.
function basket(){
 const R0=.46,R1=.62,H=.4,rad=y=>mix(R0,R1,pow(y/H,.8));cyl('#a86a38',0,.02,0,R0*.98,.05,R0,28);
 for(let r=0;r<6;r++){const y=.03+r*.064;for(let i=0;i<24;i++){const a=(i+(r%2)*.5)*TAU/24,q=rad(y)+.01;group([q*sin(a),y+.03,q*cos(a)],a,()=>ball(i%2?'#dea566':'#cb8f50',0,0,0,.09,.04,.045,10))}}
 cyl('#fff3e0',0,.24,0,.52,.02,.52,28);
 // the cloth lines the inside, folds over the rim and hangs down in soft waves
 for(const s of [1,-1])sheet(30,216,(u,v)=>{const a=v*TAU,w=sin(a*7),x=u<.4?mix(R1-.13,R1-.01,u/.4):R1+.055*sin((u-.4)/.6*PI/2)+(u-.4)*.05*w,y=u<.4?mix(.25,H+.045,pow(u/.4,.7)):H+.045-pow((u-.4)/.6,1.4)*(.17+.03*w);return[x*sin(a)*(1+s*.004),y+s*.003,x*cos(a)*(1+s*.004)]},(u,v)=>{const A=Math.floor(v*36)%2,B=Math.floor(u*6)%2;return rgb(A&&B?'#ef7d6e':A||B?'#f9b9ac':'#fffaf2')},s);
 for(let i=0;i<20;i++){const p=i/20*PI,q=(i+1)/20*PI,f=a=>[-(R1+.02)*cos(a),H-.02+.62*sin(a),-.0];tube(i%2?'#cb8f50':'#dea566',f(p),f(q),.042,.042,10)}
}
// A fortune cookie: a round wafer folded over, then bent across the fold until its two corners point down and the mouth stays open.
function cookie(paper){
 const pale=rgb(paper?'#fbf7ec':'#f9cd88'),warm=rgb(paper?'#e6dcc4':'#e09a48'),deep=rgb(paper?'#d8ccb0':'#c67c38'),L=1.15,
  lay=([x,y,z])=>[x*1.1,.42+(y*cos(L)+z*sin(L))*1.1,(-y*sin(L)+z*cos(L))*1.1],
  // u runs from one corner over the top to the other, v from the mouth to the round fold, along the front and back again
  skin=k=>(u,v)=>{
   const s=clamp(u*2-1,-.999,.999),q=abs(s),f=s*2.42,r=.6*(1+.1*q**4),d=max(0,1-abs(v*2-1))*(k<1?.86:1),e=pow(sin(d*PI/2),1.05),g=Math.sign(s),t=pow(q,.85),
    ix=.446*g*t+.05*sin(PI*q)*g,iy=.1-.586*t+.05*sin(PI*q),
    w=(v<.5?1:-1)*.36*pow(1-pow(q,2.6),.7)*pow(max(0,cos(d*PI/2)),.62)*(1-Math.exp(-pow(q/.2,1.5))*.8*pow(1-d,.7))*k;
   return lay([ix+(r*sin(f)*1.02-ix)*e,iy+(r*cos(f)*.98-iy)*e,w])},
  tone=(u,v)=>{const q=abs(u*2-1),d=1-abs(v*2-1);return mixc(pale,warm,clamp(pow(d,6)*.55+pow(q,5)*.75,0,1))};
 sheet(40,56,skin(1),tone,1);sheet(26,40,skin(.93),(u,v)=>mixc(deep,warm,.25+.5*(1-abs(v*2-1))),-1);
 // A soft toasted lip around the mouth.
 const lip=skin(1),rim=paper?'#efe6d0':'#e9a558';for(const v of [.004,.996])for(let i=0;i<70;i++){const a=lip((i+.4)/70.8,v),b=lip((i+1.7)/70.8,v),q=.012+.014*sin(PI*(i+.5)/70);tube(rim,a,b,q,q,8)}
 // The slip of paper, with a small heart at its end.
 const slip=(u,v,o=0)=>lay([.03+.17*sin(u*2.2)+(v-.5)*.25,.02-.72*u+(v-.5)*.06,.12+.17*sin(u*3.2)+o]);
 for(const s of [1,-1])sheet(6,20,(u,v)=>slip(u,v,s*.007),()=>rgb('#fff1d2'),s);
 for(const s of [1,-1])grid(8,28,(u,v)=>{const a=u*TAU,n=sin(a),x=n*n*n,y=.8125*cos(a)-.3125*cos(2*a)-.125*cos(3*a)-.0625*cos(4*a);vtx(slip(.8-y*v*.105,.5+x*v*.3,s*.016),unit([0,.8*s,.6*s]),rgb('#f4776b'))})
}
// The same cookie once it has been opened: two halves still holding at the fold, with the slip lying in between.
function opened(){
 const pale=rgb('#f9cd88'),warm=rgb('#e09a48'),deep=rgb('#c67c38'),crumb=rgb('#ffe9c0'),L=1.15,tri=x=>abs((x%1+1)%1*2-1)*2-1,
  lay=([x,y,z])=>[x*1.1,.42+(y*cos(L)+z*sin(L))*1.1,(-y*sin(L)+z*cos(L))*1.1],
  jag=v=>{const w=v<.5?v:1-v+.37;return .5+.0115*sin(w*31+.7)+.0065*tri(w*13.3+.4)},
  skin=(u,v,k)=>{const s=clamp(u*2-1,-.999,.999),q=abs(s),a=s*2.42,r=(.6-(1-k)*.45)*(1+.1*q**4),d=max(0,1-abs(v*2-1)),e=pow(sin(d*PI/2),1.05),g=Math.sign(s),tt=pow(q,.85),
   ix=.446*g*tt+.05*sin(PI*q)*g,iy=.1-.586*tt+.05*sin(PI*q),w=(v<.5?1:-1)*.36*pow(1-pow(q,2.6),.7)*pow(max(0,cos(d*PI/2)),.62)*(1-Math.exp(-pow(q/.2,1.5))*.8*pow(1-d,.7));
   return[ix+(r*sin(a)*1.02-ix)*e,iy+(r*cos(a)*.98-iy)*e,w*(k<1?.8:1)]};
 for(const side of [-1,1]){
  const th=.34*(side<0?1.06:.86)*side,c=cos(th),s=sin(th),pose=([x,y,z])=>{y-=.588;return lay([x*c-y*s+side*.035,x*s+y*c+.588,z])},at=(a,v)=>{const e=jag(v);return side<0?a*e:1-a*(1-e)};
  sheet(40,24,(a,v)=>pose(skin(at(a,v),v,1)),(a,v)=>{const u=at(a,v),q=abs(u*2-1),d=1-abs(v*2-1);return mixc(mixc(pale,warm,clamp(pow(d,6)*.55+pow(q,5)*.75,0,1)),crumb,.45*Math.exp(-abs(u-jag(v))*70))},-side);
  sheet(28,16,(a,v)=>pose(skin(at(a,v),v,.9)),a=>mixc(deep,warm,.3+.4*a),side);
  for(const g of [1,-1])sheet(56,3,(a,v)=>{const p=skin(jag(v),v,1),q=skin(jag(v),v,.9);return pose(p.map((x,i)=>mix(x,q[i],a)))},()=>crumb,g);
  for(const v of [.004,.996])for(let i=0;i<20;i++)tube('#e9a558',pose(skin(at((i+.4)/20.8,v),v,1)),pose(skin(at((i+1.6)/20.8,v),v,1)),.022,.022,6)
 }
 for(const s of [1,-1])sheet(4,16,(u,v)=>lay([.02+.1*sin(u*2.4)+(v-.5)*.27,.28-1.02*u,.1+.12*sin(u*3)+s*.007]),()=>rgb('#fff1d2'),s)
}
function planter(){cyl('#b5613c',0,0,0,.36,.52,.5,26);ring('#cf7a50',[0,.52,0],.5,.07,false,28);cyl('#6a4326',0,.5,0,.46,.04,.46,22)}
const eyes=(x,y,z,s=1)=>{for(const k of [-1,1]){ball('#fffdf5',x+k*.12*s,y,z,.1*s,.11*s,.06*s,14);ball('#2a2320',x+k*.12*s+.015,y,z+.05*s,.05*s,.06*s,.03*s,10)}};
function croissant(x,y,z,a,s=1){group([x,y,z],a,()=>{for(let i=-3;i<=3;i++)ball(i%2?'#d98b35':'#eda94c',i*.1,-.018*i*i,0,.09-.008*abs(i),.115-.022*abs(i),.115-.022*abs(i),12)},s)}
const PLANTS={
 croissant(){cyl('#97532f',0,0,0,.1,.75,.07);for(const [x,y,z,q] of [[0,1.02,0,.46],[-.3,.86,.06,.3],[.32,.9,0,.32],[.05,1.34,0,.32]])ball('#7cc64a',x,y,z,q,q*.95,q,16);for(const [x,y,z,a] of [[-.28,.9,.33,.2],[.3,1.02,.32,-.3],[.02,1.26,.36,.1],[-.02,.74,.42,-.1]])croissant(x,y,z,a,.8)},
 daepa(){cyl('#fffdf2',0,-.05,0,.17,.62,.15,20);cyl('#cfe9a5',0,.55,0,.15,.22,.15,20);for(const [a,l] of [[-.42,1.05],[-.14,1.35],[.16,1.3],[.45,1]])tube('#4fae4a',[a*.18,.72,0],[a*1.15,.72+l*.62,.05*a],.085,.03,12);for(let i=0;i<5;i++)tube('#f4ecd8',[0,0,0],[.2*cos(i*1.3),-.02,.2*sin(i*1.3)],.025,.01,6)},
 mushroom(){cyl('#fff3dc',0,0,0,.2,.5,.17,22);const c='#a6adbb';ball(c,0,.62,0,.52,.36,.5,26,.9);for(const [x,y,z] of [[-.3,.84,.12],[.28,.86,.05],[0,.97,-.05]])ball('#d5dae3',x,y,z,.09,.05,.09,10);eyes(0,.6,.46,1)},
 cactus(){for(const s of [-1,1]){tube('#4fae6b',[s*.12,0,0],[s*.3,.62,0],.15,.17,16);ball('#4fae6b',s*.3,.62,0,.17,.17,.16,16);tube('#5fbe78',[s*.3,.62,0],[s*.05,.98,0],.15,.11,16);ball('#5fbe78',s*.05,.98,0,.11,.11,.11,14)}ball('#ff7f9c',0,1.12,.02,.09,.09,.09,12);for(let i=0;i<8;i++)ball('#fffdf2',(i%2?1:-1)*(.2+.04*(i%3)),.15+i*.1,.16,.018,.018,.018,6)},
 bell(){tube('#58a23d',[0,0,0],[.04,.95,0],.045,.03,10);for(const [x,y,a,w] of [[-.3,.62,.5,0],[.33,.78,-.5,1],[.04,1.04,0,0]]){line('#58a23d',[.03,y+.12,0],[x*.8,y+.16,0],.025);group([x,y-.12,.06],a,()=>shell(w,false,false,0),.5)}},
 sunflower(){for(const s of [-1,1]){tube('#58a23d',[0,0,0],[s*.28,.85+.1*s,0],.045,.035,10);group([s*.28,.95+.1*s,.04],s*-.45,()=>{for(let i=0;i<12;i++)ball('#ffc42e',.24*cos(i*PI/6),.24*sin(i*PI/6),0,.09,.09,.035,8);ball('#8a5631',0,0,.03,.18,.18,.07,16);eyes(0,.02,.09,.55)})}ball('#6bbf3e',-.16,.3,.03,.14,.05,.08,10);ball('#6bbf3e',.16,.38,.03,.14,.05,.08,10)}
};
function log(x,y,z,r,l){
 tube('#a5653a',[x-l/2,y,z],[x+l/2,y,z],r,r,18);
 for(const s of [-1,1]){tube('#f0c78e',[x+s*(l/2-.01),y,z],[x+s*(l/2+.012),y,z],r*.86,r*.86,18);tube('#d79a5a',[x+s*(l/2+.01),y,z],[x+s*(l/2+.018),y,z],r*.5,r*.5,14);tube('#f0c78e',[x+s*(l/2+.016),y,z],[x+s*(l/2+.024),y,z],r*.3,r*.3,12)}
}
function woodpile(){for(let i=0;i<4;i++)log((i%2)*.05,.19,-.52+i*.35,.185,1.62);for(let i=0;i<3;i++)log(-.04+(i%2)*.07,.5,-.35+i*.35,.18,1.58);for(let i=0;i<2;i++)log(.02,.8,-.17+i*.35,.175,1.54)}
function rope(){for(let j=0;j<4;j++)ring(j%2?'#e2bd84':'#d3a868',[0,.07+j*.1,0],.27-.012*j,.068,false,30);ring('#e2bd84',[0,.07,0],.14,.06,false,20);line('#d3a868',[.25,.06,.05],[.5,.05,.3],.05);line('#d3a868',[.5,.05,.3],[.42,.05,.52],.05)}
function thicket(){for(const [x,z,r] of [[-.52*U,-.05*U,.62],[.48*U,-.5*U,.66],[.25*U,.2*U,.56],[-.3*U,.62*U,.54]])bush(x,-.03,z,r,['#5ec459','#57b84c','#74c541'][round(rnd()*2)]);for(let i=0;i<7;i++){const a=i*2.4;ball('#ff7b67',.75*cos(a),.55+.1*(i%3),.6*sin(a),.07,.07,.07,8)}}
function crag(){rock(-.65*U,0,-.1*U,.52);rock(0,0,-.22*U,.68);rock(.48*U,0,.23*U,.46);rock(-.2*U,0,.28*U,.24);for(const [x,y,z] of [[.1,.5,.22],[-.62,.4,.2]])ball('#7fb98a',x,y,z,.13,.04,.1,10)}
function glass(){
 group([0,.17,0],roll(-1.2),()=>{const c='#4fb3b1';
  tube(c,[0,-.42,0],[0,.22,0],.2,.2,24);ball(c,0,-.42,0,.2,.08,.2,20);ball(c,0,.22,0,.2,.16,.2,20);tube(c,[0,.3,0],[0,.6,0],.085,.075,18);ring('#8fd8d2',[0,.6,0],.085,.028,false,18);tube('#b97b48',[0,.57,0],[0,.74,0],.066,.074,16);
  tube('#fff3d6',[0,-.3,.012],[0,.16,.012],.204,.204,24);ring('#f4685c',[0,-.07,.012],.206,.02,false,24);ball('#eafffb',-.12,-.02,.16,.025,.26,.03,10)})
}
function meadow(){
 V=[];I=[];mat=0;seed=2027;spots={};style={roof:'@2',stripe:'#ffba28'};
 land([[0,-.18,'#d29845',-1],[1,-.149,'#df9e50',0],[1,.066,'#e4aa5d',.08],[.985,.233,'#ffcb78',.61],[.955,.327,'#ffe39c',1],[0,.327,'#ffe39c',1]],BX,BZ,0,0,190);
 land([[0,.31,'#c79243',-1],[1,.317,'#bd8938',0],[1,.389,'#96be3d',.06],[.993,.506,'#a2d33e',.5],[.967,.589,'#baDF60',.9],[.922,.598,'#badF60',1],[0,.598,'#badF60',1]],AX,AZ,0,0,190);
 for(let j=0;j<560;j++){const a=rnd()*TAU,r=sqrt(rnd())*.94,x=cos(a)*7*r,z=sin(a)*5.25*r,y=height(x,z),s=.02+rnd()*.06;if(abs(x)<.9&&z>4)continue;ball(y>.5?(j%2?'#d8eb7b':'#88c64e'):(j%2?'#f9bf6b':'#fff2bd'),x*U,(y>.5?LAWN:SAND)+.002,z*U,s*.86,.011,s*.656,5)}
 // Flat stones lead from the door to the pier.
 for(let j=0;j<9;j++){const v=j/8,x=mix(-1.02,0,min(1,v*1.7))+.09*sin(v*9),z=mix(-.2,4.0,v);ball('#ffe7b7',x*U,height(x,z)+.004,z*U,.27+rnd()*.06,.045,.2+rnd()*.03,14,.72)}
 cottage(PLAN.house[0]*U,PLAN.house[1]*U,0);
 group([-6.05*U,SAND,-.05*U],.5,chest);
 for(const [x,z,s,k] of PLAN.trees)group([0,0,0],0,()=>tree(x*U,LAWN-.04,z*U,s,k),1,6+rnd()*.85);
 group([-2.65*U,LAWN,-.6*U],.25,mail,.95);
 for(const [x,z,r] of [[-2.16,-2.35,.27],[.82,-2.3,.3],[.84,-1.8,.2]])bush(x*U,LAWN-.03,z*U,r,'#86cb37');
 for(const [x,z,n,r] of [[-5.2,.7,6,.42],[-1.9,2.85,5,.35],[2.1,3.1,6,.42],[5.0,-.5,5,.36],[2.35,-2.9,6,.4],[-2.2,-3.3,5,.36],[1.95,.75,4,.3]])blooms(x*U,z*U,n,r);
 dockAt();
 for(const [a,r,q] of [[.52,.975,.3],[1.95,.975,.34],[2.75,.98,.27],[3.6,.975,.33],[4.35,.98,.3],[5.35,.975,.34],[6.1,.98,.26]]){const x=cos(a)*BX*r*.985,z=sin(a)*BZ*r*.985;rock(x,SAND-.02,z,q);rock(x-.36*sin(a),SAND-.03,z+.36*cos(a),q*.6)}
 for(const [x,z] of [[-5.7,-3.1],[1.6,-5.0],[6.4,1.0],[-6.3,1.4],[2.4,4.55],[-4.6,3.75]])star(x*U,z*U,.2);
 for(const [a,r,q,b] of [[.35,1.1,.55,1],[2.62,1.12,.6,0],[3.5,1.1,.5,1],[5.05,1.13,.58,1]]){const x=cos(a)*BX*r,z=sin(a)*BZ*r;rock(x,-.03,z,q);rock(x-.55*sin(a),-.05,z+.55*cos(a),q*.55);if(b)gull(x,q*.82-.05,z,1.1)}
}
function dockAt(){group([0,.02,PLAN.dock.from*U-.05],0,()=>dock(0,0,0),1.16)}

// ---------- Meshes that move ----------
const parts={};
function piece(name,f){const from=I.length;group([0,0,0],0,f,1,1);parts[name]=[from,I.length-from]}
function banner(a,b,h=1.5){cyl('#fff6e2',0,0,0,.05,h,.04,12);ball('#ffc64a',0,h+.03,0,.08,.08,.08,12);for(const s of [1,-1])sheet(10,20,(u,v)=>[.04+u*.95,h-.62+v*.56,.07*sin(u*5)*u+s*.008],(u)=>rgb(u>.5?b:a),s)}
let scenery=0,baseV,baseI,worn='';
function dress(looks){
 const key=JSON.stringify(looks);if(key===worn)return;worn=key;V=[];I=[];const n0=baseV.length/10,m0=baseI.length;
 looks.forEach((w,i)=>{const from=I.length,eye=statue(w,.76);parts['p'+i]=[m0+from,I.length-from];parts['p'+i].eye=eye});
 const v=new Float32Array(baseV.length+V.length),x=new Uint32Array(m0+I.length);v.set(baseV);v.set(V,baseV.length);x.set(baseI);for(let i=0;i<I.length;i++)x[m0+i]=I[i]+n0;
 g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);g.bufferData(g.ELEMENT_ARRAY_BUFFER,x,g.STATIC_DRAW);V=[];I=[];dirty=true
}
// What winter lays on the island: a thick cover on the roof, a few drifts, and a snowman on the beach.
const MAN=[-3.3,4.4,.42];
function winter(){
 const c='#eef4fa';
 group([PLAN.house[0]*U,.59,PLAN.house[1]*U],0,()=>{
  for(const s of [-1,1])group([0,3.14,0],roll(-s*.72),()=>{box(c,1.0*s,.27,0,2.06,.27,3.08,.13);for(let i=0;i<8;i++)ball(c,(1.98+.09*sin(i*2.3))*s,.235,-1.31+i*.375,.24+.05*sin(i*1.7),.135,.26,12)});
  tube(c,[0,3.42,-1.46],[0,3.42,1.46],.2,.2,18);for(const s of [-1,1])ball(c,0,3.42,1.46*s,.2,.2,.1,14);
  ball(c,.86,3.7,-.56,.36,.13,.36,16)
 },.94);
 for(const [x,z,a,b,h] of [[-2.55,-2.75,.55,.4,.2],[1.05,-2.75,.5,.36,.17],[4.9,-.75,.62,.42,.2],[-4.75,1.0,.5,.36,.16],[1.95,3.05,.46,.32,.14]])ball(c,x*U,LAWN-.02,z*U,a,h,b,18);
 group([MAN[0]*U,SAND,MAN[1]*U],.18,()=>{
  ball(c,0,.36,0,.46,.42,.46,22);ball(c,0,.98,0,.34,.33,.34,20);ring('#ee5a4c',[0,.74,0],.27,.075,false,26);box('#ee5a4c',.16,.56,.36,.13,.34,.07,.03);
  for(const s of [-1,1]){ball('#2a2320',.115*s,1.05,.3,.036,.045,.03,10);tube('#8a5a3a',[.38*s,.5,.04],[.74*s,.74,.1],.03,.02,8)}
  tube('#ff8a3c',[0,.97,.31],[0,.95,.58],.05,.012,10);ball('#2a2320',0,.5,.44,.035,.035,.025,8);ball('#2a2320',0,.32,.455,.035,.035,.025,8)
 })
}
let tints=new Float32Array(15);
function build(looks){
 meadow();scenery=I.length;
 for(const w of [0,1]){piece('shell'+w,()=>shell(w));piece('pin'+w,()=>banner('@'+w,'@'+w,1.15));piece('flag'+w,()=>banner('@'+w,'@'+w,2.1))}
 piece('flag2',()=>banner('@0','@1',2.1));for(const s of ['v','vw','h','hw','moon','heart']){piece('our-'+s,()=>flag(s));piece('own-'+s,()=>flag(s,true))}piece('scroll',scroll);
 {const from=I.length;group([0,0,0],0,winter,1,1.005);parts.snow=[from,I.length-from]}
 piece('sel',()=>ring('#3188ff',[0,.075,0],1,.04));
 [chair,()=>tree(0,0,0,.766,2),cafe,()=>blooms(0,0,10,.506,0),picnic,parasol,mail,music,easel,hydrangea,fire,()=>group([0,0,0],0,tent,.754),lantern].forEach((f,n)=>piece('prop'+n,f));piece('heap',heap);
 piece('bench',()=>group([0,0,0],0,chair,1.22));piece('wood',woodpile);piece('bloom',()=>tree(0,-.04,0,1.0,2));piece('rocks',crag);piece('rope',rope);piece('bush',thicket);
 piece('bottle',glass);piece('basket',basket);piece('cookie',()=>cookie());piece('opened',opened);piece('paper',()=>cookie(true));piece('gull',()=>gull(0,0,0,1.25));
 
 piece('sprout',()=>{tube('#58a23d',[0,.5,0],[0,.78,0],.03,.025,8);for(const s of [-1,1])group([0,.78,0],roll(-s*.5),()=>ball('#7cc64a',s*.16,.02,0,.17,.035,.09,12))});
 piece('bud',()=>{tube('#58a23d',[0,.5,0],[0,1.0,0],.04,.03,8);for(const s of [-1,1])group([0,.74,0],roll(-s*.4),()=>ball('#7cc64a',s*.18,.02,0,.19,.04,.1,12));ball('#a9d86a',0,1.12,0,.17,.22,.17,16);ball('#ffd873',0,1.26,0,.08,.1,.08,12)});
 for(const n in PLANTS)piece(n,PLANTS[n]);
 piece('flower',()=>{for(const [x,z,c] of [[-.2,0,'#ff9db1'],[.18,.08,'#fff3ce'],[0,-.14,'#ffca2b']])flower(x,-.02,z,c,1.9)});
 piece('chime',()=>{cyl(wood,0,0,0,.055,1.35,.045,12);tube(wood,[-.02,1.32,0],[.76,1.32,0],.045,.04,10);for(const [x,l,w] of [[.14,.42,0],[.4,.62,1],[.62,.26,0]]){tube('#f0e2c0',[x,1.32,0],[x,1.32-l,0],.012,.012,6);group([x-.055,1.32-l-.235,.02],0,()=>shell(w,false,false,0),.4)}});
 piece('leaf',()=>ball('#7cc64a',0,0,0,.12,.025,.07,8));piece('petal',()=>ball('#ffb0bb',0,0,0,.1,.025,.08,8));piece('sand',()=>ball('#ffe9b4',0,0,0,.09,.09,.09,8));piece('gold',()=>ball('#ffcf4d',0,0,0,.07,.07,.07,8));piece('chip',()=>ball('#d9953f',0,0,0,.06,.05,.06,8));piece('drop',()=>ball('#c9f4f6',0,0,0,.08,.1,.08,8));
 piece('disc',()=>ball('#8b93a5',0,0,0,.24,.09,.2,18));piece('slate',()=>{ball('#8b93a5',0,.07,0,.3,.085,.24,18);ball('#a5adbd',.05,.2,.02,.24,.075,.2,18);ball('#7d8698',-.03,.31,0,.18,.065,.16,16)});
 // Where I have already looked.
 piece('steps',()=>{for(const [x,z] of [[-.16,-.2],[.12,-.02],[-.12,.18]]){ball('#c08b4e',x,.012,z,.085,.012,.11,12);for(const q of [-1,0,1])ball('#c08b4e',x+q*.075,.012,z-.13+.02*abs(q),.03,.01,.035,8)}});
 piece('crumb',()=>{for(let i=0;i<7;i++)ball(i%2?'#d9953f':'#f0bd6c',.32*cos(i*2.4)*(.4+i*.1),.03,.3*sin(i*2.4)*(.4+i*.1),.06,.04,.055,8)});
 piece('bad',()=>ring('#f4574d',[0,.06,0],.5,.05,false,40));piece('good',()=>ring('#2fc79b',[0,.06,0],.5,.05,false,40));
 mat=0;let from=I.length;boat(0,0,0,.9);parts.boat=[from,I.length-from];
 from=I.length;mat=7;ball('#ffffff',0,0,0,1,1,1,6);mat=0;parts.fall=[from,I.length-from];
 from=I.length;mat=4;box(white,0,-.051,0,900,.1,900,0);mat=0;parts.sea=[from,I.length-from];
 baseV=Float32Array.from(V);baseI=Uint32Array.from(I);V=[];I=[];dress(looks)
}

// ---------- State of the island ----------
const calm=matchMedia('(prefers-reduced-motion: reduce)');
let W=0,H=0,k=20,cx=0,cy=0,basisNow,tell=()=>{},was=0,running=false;
// How near the island stands when we come to it.
const HOME9=1.24;
const cam={x:0,z:0,el:1,yaw:0,k:0,y:0},pad={x:0,z:0},view={px:0,pz:0,vx:0,vz:0,yaw:0,el:.98,zoom:HOME9,spin:0,tip:0,home:false},focus={x:0,z:0},room={top:90,bottom:110};
// Two pebbles; the phone in hand decides which of them is 'me'.
const folk=[0,1].map(i=>({i,x:i?PLAN.mate[0]:PLAN.start[0],z:i?PLAN.mate[1]:PLAN.start[1],vx:0,vz:0,a:0,step:0,hop:-1e4,joy:-1e4,path:[],moved:0}));
// Before the island is opened its flag and its two pebbles are kept out of sight.
const veil={folk:[false,false],flag:false,t:0};
let me=folk[0],you=folk[1],mode='map',scene={shells:[],things:[]},spots9=[],bits=[],search=null,lift=null,birds=[],flights=[],aimer=null,rips=[],near=null,still=0,shake={},stroll=0,hop9=0;
const lids=[performance.now()+1500,performance.now()+2700];
function wink(i,ts){if(calm.matches||ts<lids[i])return 0;const u=(ts-lids[i])/237;if(u>=1){lids[i]=ts+2800+Math.random()*3300;return 0}return sin(PI*u)}
function size(){W=can.clientWidth;H=can.clientHeight;if(!W||!H)return;const d=min(2,devicePixelRatio||1,1500/W);can.width=round(W*d);can.height=round(H*d)}
const project=p=>[cx+k*dot(p,basisNow[0]),cy-k*dot(p,basisNow[1])];
// The spot on the ground under a finger, in squares.
function ground(x,y,h=.5){const a=(x-cx)/k,b=(y-cy+k*h*cos(cam.el))/(k*sin(cam.el));return[(a*cos(cam.yaw)+b*sin(cam.yaw))/U,(b*cos(cam.yaw)-a*sin(cam.yaw))/U]}
function burst(kind,p,n,up=1){for(let i=0;i<n;i++){const a=i*2.4+Math.random(),s=.7+Math.random()*1.3;bits.push({kind,p:p.slice(),v:[cos(a)*s,(2.1+Math.random()*1.7)*up,sin(a)*s*.8],a:Math.random()*TAU,t:0,life:.75+Math.random()*.45})}}
const turn=(a,b,q)=>{let d=(b-a+PI)%TAU;if(d<0)d+=TAU;return a+(d-PI)*q};

// ---------- Finding a way ----------
const Q=.25,NX=33,NZ=31;let grid9=null;
function cells(){const l=new Uint8Array((NX*2+1)*(NZ*2+1));for(let j=-NZ;j<=NZ;j++)for(let i=-NX;i<=NX;i++)l[(j+NZ)*(NX*2+1)+i+NX]=open9(i*Q,j*Q)?1:0;return l}
const cell=(x,z)=>(clamp(round(z/Q),-NZ,NZ)+NZ)*(NX*2+1)+clamp(round(x/Q),-NX,NX)+NX,spotOf=c=>[(c%(NX*2+1)-NX)*Q,(Math.floor(c/(NX*2+1))-NZ)*Q];
function clear9(a,b){const n=Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/.12);for(let i=1;i<n;i++)if(!open9(mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)))return false;return true}
function flood(l,from){const w=NX*2+1,back=new Int32Array(l.length).fill(-2);let s=cell(...from);if(!l[s]){let best=9;for(let c=0;c<l.length;c++)if(l[c]){const[x,z]=spotOf(c),d=hypot(x-from[0],z-from[1]);if(d<best){best=d;s=c}}}back[s]=-1;const q=[s];for(let i=0;i<q.length;i++){const c=q[i],x=c%w;for(const[d,e]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){if(x+d<0||x+d>=w)continue;const n=c+d+e*w;if(n<0||n>=l.length||!l[n]||back[n]!==-2)continue;if(d&&e&&(!l[c+d]||!l[c+e*w]))continue;back[n]=c;q.push(n)}}return back}
function route(from,to){
 grid9??=cells();to=free(...to);if(clear9(from,to))return[to];
 const back=flood(grid9,from);let c=cell(...to),best=9;if(back[c]===-2){for(let n=0;n<back.length;n++)if(back[n]!==-2){const[x,z]=spotOf(n),d=hypot(x-to[0],z-to[1]);if(d<best){best=d;c=n}}if(best>1.4)return[]}
 const p=[];while(c>=0&&back[c]!==-1){p.unshift(spotOf(c));c=back[c]}if(best>1)p.push(to);
 for(let i=0;i<p.length;i++)while(i+1<p.length&&clear9(i?p[i-1]:from,p[i+1]))p.splice(i,1);return p
}
// Would something this wide, standing here, still leave every place within reach?
function fits(x,z,r=.26){
 const e=hypot(x/PLAN.walk[0],z/PLAN.walk[1]);if(e>.93||z>4.1&&abs(x)<1.1)return false;
 for(const l of [solids,grown])for(const [a,b,q] of l)if(hypot(x-a,z-b)<q+r+.12)return false;
 if(x>HOUSE[0]-r-.1&&x<HOUSE[2]+r+.1&&z>HOUSE[1]-r-.1&&z<HOUSE[3]+r+.4)return false;
 for(const o of [PLAN.mail,PLAN.basket,PLAN.bottle,PLAN.start,...(SCROLL?[PLAN.log]:[]),...PLAN.spots.map(s=>s.stand)])if(hypot(x-o[0],z-o[1])<.95)return false;
 return passes(x,z,r)
}
function passes(x,z,r){
 grown.push([x,z,r]);const back=flood(cells(),PLAN.start),ok=[...PLAN.spots.map(s=>s.stand),PLAN.post,[-2.65,.2],[1.15,-.1],[2.6,2.1],[7,0],[-7,0],[0,-5],[4.9,3.5],[-4.9,3.5]].every(p=>{for(let c=0;c<back.length;c++)if(back[c]!==-2){const[a,b]=spotOf(c);if(hypot(a-p[0],b-p[1])<.4)return true}return false});grown.pop();return ok
}

// ---------- Moving ----------
const zOf=n=>{let z=2.4,gap=1.9;for(let i=0;i<n;i++){gap=max(.7,gap*.9);z+=gap}return z};
const place9=(id,x=0)=>{const o=PLAN.spots.find(s=>s.id===id);return o};
function follow(o,dt,v){
 if(!o.path.length)return 0;const[x,z]=o.path[0],dx=x-o.x,dz=z-o.z,d=hypot(dx,dz);if(d<.06){o.path.shift();return o.path.length?follow(o,dt,v):0}
 const s=min(d,v*dt),[a,b]=free(o.x+dx/d*s,o.z+dz/d*s),went=hypot(a-o.x,b-o.z);o.x=a;o.z=b;o.a=turn(o.a,Math.atan2(dx,dz),1-Math.exp(-dt*12));o.step+=dt*(3.2+v*2.2);o.stuck=went<s*.3?(o.stuck||0)+dt:0;if(o.stuck>.5){o.path=[];o.stuck=0}return went/dt
}
function step(dt,ts){
 // A light push waddles, a full push hurries, and letting go stops at once.
 const push=hypot(pad.x,pad.z),free9=(mode==='walk'||mode==='map')&&!search&&!lift&&!edit,go=free9&&push>.12;
 if(go){
  me.path=[];const want=push>.88?4:2.4,c=cos(cam.yaw),s=sin(cam.yaw),px=(pad.x*c+pad.z*s)/push,pz=(pad.z*c-pad.x*s)/push,q=1-Math.exp(-dt*16);
  me.vx+=(px*want-me.vx)*q;me.vz+=(pz*want-me.vz)*q;const v=hypot(me.vx,me.vz),[x,z]=free(me.x+me.vx*dt,me.z+me.vz*dt);me.moved=hypot(x-me.x,z-me.z)/dt;me.x=x;me.z=z;me.step+=dt*(3.2+v*2.2);me.a=turn(me.a,Math.atan2(me.vx,me.vz),1-Math.exp(-dt*12))
 }else{me.vx=me.vz=0;me.moved=free9?follow(me,dt,3):0}
 if(me.moved>.05)still=0;else{still+=dt;if(mode!=='skip'&&!search)me.a=turn(me.a,cam.yaw,1-Math.exp(-dt*(still>.6?4:0)))}
 // The other pebble rests, and takes a few steps now and then.
 if(edit)you.moved=0;else if(mode!=='skip'){you.moved=follow(you,dt,1.7);if(!you.moved){you.a=turn(you.a,cam.yaw+clamp((()=>{let d=(Math.atan2(me.x-you.x,me.z-you.z)-cam.yaw+PI)%TAU;if(d<0)d+=TAU;return d-PI})(),-.75,.75),.06);if(ts>stroll&&!calm.matches&&fall===null){if(stroll){for(let i=0;i<9;i++){const p=[-1.7+Math.random()*3.4,.4+Math.random()*2.4];if(open9(...p)&&hypot(p[0]-me.x,p[1]-me.z)>1.2){you.path=route([you.x,you.z],p);break}}}stroll=ts+9000+Math.random()*7000}}}
 if(view.home){view.yaw*=Math.exp(-dt*7);view.el=mix(view.el,.98,1-Math.exp(-dt*7));view.zoom=mix(view.zoom,HOME9,1-Math.exp(-dt*7));if(abs(view.yaw)<.004){view.yaw=0;view.home=false}}
 if(view.hold)view.yaw-=view.hold*dt*1.7;
 if(view.goal!=null){const q=(view.goal-view.yaw)*(1-Math.exp(-dt*7));view.yaw+=q;if(abs(view.goal-view.yaw)<.003){view.yaw=view.goal;view.goal=null}}
 if(!active9&&(view.vx||view.vz)){slide(view.vx*dt,view.vz*dt);const q=Math.exp(-dt*5);view.vx*=q;view.vz*=q;if(hypot(view.vx,view.vz)<.05)view.vx=view.vz=0}
 // Walking on brings the view back to me.
 // Seen close from above, the view keeps up with me.
 if(mode!=='map'||edit||active9||view.home||view.zoom<=1.12)trail=false;else if(me.moved>.05)trail=true;
 if(trail){const q=Math.exp(-dt*(me.moved>.05?2.6:3.6)),c=cos(view.yaw),s=sin(view.yaw),w=clamp(.5+(view.zoom-HOME9)*.7,.4,1)*U,X=(me.x*c-me.z*s)*w,Z=(me.x*s+me.z*c)*w;view.vx=view.vz=0;view.px=X+(view.px-X)*q;view.pz=Z+(view.pz-Z)*q;if(me.moved<=.05&&hypot(view.px-X,view.pz-Z)<.02)trail=false}
 if(mode==='walk'&&me.moved>.05&&!active9){const q=Math.exp(-dt*3.2);view.px*=q;view.pz*=q;view.vx=view.vz=0}
 if(view.spin){view.yaw+=view.spin*dt;view.spin*=Math.exp(-dt*4.5);if(abs(view.spin)<.02)view.spin=0}
 for(const s of scene.shells){
  if(s.got===undefined&&(mode==='walk'||mode==='map')&&!edit&&hypot(s.x-me.x,s.z-me.z)<1){s.got=0;tell('scoop',s.key)}
  if(s.got!==undefined&&s.got<1){s.got=min(1,s.got+dt*3.3);if(s.got===1){me.hop=ts;tell('shell',s.key,project([me.x*U,height(me.x,me.z)+1.2,me.z*U]))}}
 }
 // Something to do here? Whichever is closest, once I have stopped.
 if(mode==='walk'&&!search&&!lift){let hit=null,least=1/0;if(still>.12)for(const p of spots9){const d=hypot(p.x-me.x,p.z-me.z);if(d<p.r&&d/p.r<least){least=d/p.r;hit=p.id}}if(hit!==near){near=hit;tell('near',near)}}
 if(search){
  const s=search,u=(ts-s.t)/1300,o=place9(s.id);shake[s.id]=u<1?sin(ts*.034)*.05*(1-u*.4):0;
  if(ts-s.last>190&&u<1){s.last=ts;burst({bloom:'petal',rocks:'sand',rope:'sand'}[s.id]||'leaf',[o.at[0]*U,height(...o.at)+.5,o.at[1]*U],3)}
  if(u>=1){shake[s.id]=0;search=null;near=null;still=0;if(s.win){lift={t:ts,mesh:s.win};me.hop=ts;burst('gold',[me.x*U,height(me.x,me.z)+1.2,me.z*U],18)}else birds.push({t:ts,p:[o.at[0]*U,height(...o.at)+.5,o.at[1]*U]});tell('searched',s.id,!!s.win)}
 }
 birds=birds.filter(b=>b.guide||ts-b.t<2300);
 for(const b of birds)if(b.guide){const d=hypot(b.p[0]-b.to[0],b.p[2]-b.to[1]),far=hypot(b.p[0]/U-me.x,b.p[2]/U-me.z);if(d>.1&&far<3.2){const v=min(d,dt*4.2);b.p[0]+=(b.to[0]-b.p[0])/d*v;b.p[2]+=(b.to[1]-b.p[2])/d*v;b.a=turn(b.a||0,Math.atan2(b.to[0]-b.p[0],b.to[1]-b.p[2]),.12);b.y=mix(b.y||0,1,.08)}else{b.y=mix(b.y||0,0,.08);b.a=turn(b.a||0,Math.atan2(me.x*U-b.p[0],me.z*U-b.p[2]),.08)}}
 bits=bits.filter(b=>(b.t+=dt)<b.life);for(const b of bits){b.v[1]-=7.5*dt;b.p=add(b.p,mul(b.v,dt));b.a+=dt*5}
 for(const s of flights)fly(s,ts,dt);
 rips=rips.filter(r=>ts-r.t<1600)
}
function fly(s,ts,dt){
 while(s.i<s.legs.length&&ts-s.start>=(s.legs[s.i].t+s.legs[s.i].time)*1000){
  const l=s.legs[s.i++],last=s.i===s.legs.length;s.p=l.b.slice();rips.unshift({p:l.b,t:ts,power:last?1.4:.8});rips.length=min(8,rips.length);
  for(let i=0;i<(last?10:6);i++){const a=i*1.05;bits.push({kind:'drop',p:l.b.slice(),v:[cos(a)*(last?1.2:.8),1.8+(i%3)*(last?.8:.5),sin(a)*.9],a:0,t:0,life:.55})}
  if(!last)tell('hop',s.i,s.who,project(l.b));else{s.over=ts;s.sunk=true;tell('sunk',s.n,s.who,project(l.b))}
 }
 const l=s.legs[s.i];if(l){const u=clamp(((ts-s.start)/1000-l.t)/l.time,0,1);s.p=l.a.map((x,i)=>mix(x,l.b[i],u));s.p[1]+=l.high*4*u*(1-u);s.spin+=dt*16}else s.p[1]=-1.2*clamp((ts-s.over)/420,0,1)
}
const palm=o=>[o.x*U+(o.x>0?-.3:.3),height(o.x,o.z)+.55,o.z*U+.42];

// ---------- Drawing ----------
const uni=new Map();
function U1(p,n){let m=uni.get(p);if(!m)uni.set(p,m={});return n in m?m[n]:m[n]=g.getUniformLocation(p,n)}
// The view slides over the sea, though never so far that the island is lost. How far is kept as it looks on the screen,
// so turning the island turns it where it stands instead of swinging it about.
function slide(x,z){view.px+=x;view.pz+=z;const d=hypot(view.px/8,view.pz/8);if(d>1){view.px/=d;view.pz/=d;view.vx=view.vz=0}}
const across=(x,y)=>[-x/k,-y/(k*sin(cam.el))],slid=[0,0];
function look(dt){
 const ease=1-Math.exp(-dt*(mode==="map"?4.4:4.2)),mid=room.top+(H-room.top-room.bottom)/2;let to;
 if(edit){const th=edit.tall||230,c=cos(view.yaw),s=sin(view.yaw);
  if(edit.wear)to={x:me.x*U,z:me.z*U,el:clamp(view.el-.5,.2,.9),yaw:view.yaw,k:min(W/3.6,(H-th-70)/2.5),y:(H-th)*.56};
  else to={x:0,z:0,el:view.el,yaw:view.yaw,k:min(W/18.6,(H-th-80)/12.4)*view.zoom,y:(70+H-th)/2}}
 else if(mode==='map')to={x:0,z:0,el:view.el,yaw:view.yaw,k:min(W/19.4,(H-room.top-room.bottom)/14.2)*view.zoom,y:mid};
 else if(mode==='skip'){const f=flights.reduce((m,s)=>max(m,s.p?.[2]||0),0),z=me.z*U,near=min(W/5.6,H/8),wide=min(W/8.6,H/11.6);
  // Close to the two of us while aiming, then back to give the stone the whole sea.
  to=f?{x:0,z:max(z+2.6,f-.6),el:.62,yaw:PI,k:wide,y:H*.78-1.9*wide}:{x:0,z:z+1.2,el:.62,yaw:PI,k:near,y:H*.47-.7*near}}
 else{
  // The view keeps still while I stay near the middle, and leans forward when the house or the big tree hides me.
  const c=cos(view.yaw),s=sin(view.yaw),dx=me.x-focus.x,dz=me.z-focus.z,a=dx*c-dz*s,b=dx*s+dz*c,ox=a-clamp(a,-.9,.9),oz=b-clamp(b,-.8,.8);focus.x+=ox*c+oz*s;focus.z+=oz*c-ox*s;
  let q=0;for(let d=.4;d<3.4;d+=.2){const x=me.x+s*d,z=me.z+c*d;if(x>HOUSE[0]-.25&&x<HOUSE[2]+.25&&z>HOUSE[1]&&z<HOUSE[3]||hypot(x-4.2,z+2.1)<.95&&d<2)q=1}
  view.tip=mix(view.tip,q,1-Math.exp(-dt*3));
  to={x:clamp(focus.x*U,-6.8,6.8),z:clamp(focus.z*U,-5.2,6.4),el:max(view.el,mix(view.el,1.24,view.tip)),yaw:view.yaw,k:clamp(min(W/9.8,H/10.8),29,72)*view.zoom,y:H*.46}}
 goal9=to.k;goalY=to.y;if(!cam.k)Object.assign(cam,to);
 if(!edit?.wear&&spin9){spin9=Math.atan2(sin(spin9),cos(spin9));spin9-=spin9*min(1,dt*8);if(abs(spin9)<.004)spin9=0}
 const turning=active9>0||view.spin||view.home||view.hold||view.goal!=null;
 for(const q in to)cam[q]=q==='yaw'?turn(cam.yaw,to.yaw,turning?1-Math.exp(-dt*22):ease):mix(cam[q],to[q],q==='el'&&turning||q==='k'&&active9>0?1-Math.exp(-dt*22):ease);
 {const e=active9>0||view.vx||view.vz?1-Math.exp(-dt*26):1-Math.exp(-dt*5);const go=mode==='skip'?0:1;slid[0]=mix(slid[0],view.px*go,e);slid[1]=mix(slid[1],view.pz*go,e)}
 basisNow=basis(cam.yaw,cam.el);k=cam.k;const y9=cos(cam.yaw),s9=sin(cam.yaw),c=[cam.x+slid[0]*y9+slid[1]*s9,.5,cam.z+slid[1]*y9-slid[0]*s9];cx=W/2-k*dot(c,basisNow[0]);cy=cam.y+k*dot(c,basisNow[1])
}
let trail=false,goal9=0,goalY=0,active9=0,spin9=0,fall=null,thud=null,thuds=0,cheers=null,sizes=[];
const FALL=620,LAG=320,plunge=(ts,i)=>{
 const a=ts-fall-i*LAG,top=(cy+90)/(k*cos(cam.el));if(a<0)return[top+30,0,0];if(a<FALL){const q=a/FALL;return[top*(1-q*q),-.12*q,(i?1:-1)*TAU*(1-q)**1.5]}
 const b=a-FALL;return[b>120&&b<540?.55*sin(PI*(b-120)/420):0,b<1300?.4*Math.exp(-b/250)*cos(b/112):0,0]
};
function cast(ts){
 // Everything that moves, as [mesh, position, turn, size, squash, eyelids].
 const l=[],t=ts*.001,at=(x,z,y=0)=>[x*U,height(x,z)+y,z*U];
 if(cheers?.once&&ts-cheers.t>1750)cheers=null;
 if(fall!==null){for(let i=thuds;i<2;i++)if(ts-fall-i*LAG>=FALL){thuds=i+1;const o=i?you:me;thud?.(project([o.x*U,height(o.x,o.z),o.z*U]),i)}if(ts-fall>FALL+LAG+1300)fall=null}
 for(const s of PLAN.spots)l.push([s.id,at(...s.at,s.id==='rocks'?-.03:0),shake[s.id]||0,1,abs(shake[s.id]||0)*.7]);
 for(const s of scene.shells){if(s.got===1)continue;const y=height(s.x,s.z);
  if(s.got===undefined)l.push([s.mesh,[s.x*U,y-.08+.015*sin(t*1.7+s.x),s.z*U],.4*sin(s.x*2.1),1+.03*sin(t*2.4+s.x),0]);
  else{const u=s.got,v=u*u;l.push([s.mesh,[mix(s.x,me.x,v)*U,mix(y,height(me.x,me.z)+.5,v)+1.1*sin(PI*u),mix(s.z,me.z,v)*U],u*7,1-.75*v,0])}}
 for(const o of scene.things){if(o.id==='our'&&veil.flag)continue;const pf=o.id==='our'&&veil.t?clamp((ts-veil.t)/420,0,1):1;if(pf<1){l.push([o.mesh,at(o.x,o.z,6*(1-pf*pf)),-.12,1,0]);continue}const b=o.poke?clamp((ts-o.poke)/700,0,1):1,j=b<1?sin(b*PI*3)*(1-b):0,nod=o.nod?.12*max(0,sin(t*5.2))*max(0,sin(t*1.1)):0;l.push([o.mesh,at(o.x,o.z,(o.y||0)+(o.jump&&b<1?.5*sin(PI*b):0)+nod*1.4),(o.id==='our'?-.12+.8*sin(cam.yaw):o.a||0)+(o.sway?o.sway*sin(t*1.3+o.x):0),(o.s||1),.2*j-nod])}
 if(season[3])l.push(['snow',[0,-1.3*(1-season[3])**2,0],0,1,0]);
 for(const b of bits)l.push([b.kind,b.p,b.a,min(1,(b.life-b.t)*3),0]);
 for(const b of birds){if(b.guide)l.push(['gull',[b.p[0],height(b.p[0]/U,b.p[2]/U)+.05+(b.y||0)*(.9+.15*sin(t*9)),b.p[2]],b.a||0,1,0]);else{const u=(ts-b.t)/2300;l.push(['gull',[b.p[0]+u*u*4,b.p[1]+.9*sin(min(1,u*4)*PI/2)+u*u*7,b.p[2]-u*u*2],cam.yaw+u*2.4,min(1,u*9)*(1-max(0,u-.85)*6),0])}}
 for(const s of flights)if(s.p&&!(s.sunk&&ts-s.over>420))l.push(['disc',s.p,s.spin,1,0]);
 if(aimer!==null&&!flights.some(s=>s.who===aimer&&s.p))l.push(['disc',palm(folk[aimer]),t*2,1,0]);
 const hopOf=h=>.55*sin(PI*clamp((ts-h)/430,0,1));
 for(const o of [you,me]){if(veil.folk[o.i])continue;
  const mine=o===me,joy=ts-o.joy<2600?.4*abs(sin((ts-o.joy)*.009)):0,m=min(1,(o.moved||0)/2),s=abs(sin(o.step*1.55)),dig=mine&&search?abs(sin(ts*.016)):0,p=at(o.x,o.z,joy+.2*s*m+hopOf(o.hop)+.16*dig);
  if(mine&&lift){const u=(ts-lift.t)/1000;l.push([lift.mesh,[p[0],p[1]+mix(.5,1.0,1-Math.exp(-u*7)),p[2]],cam.yaw+(u<.8?(1-u/.8)**2*TAU:.14*sin(u*4)),min(1,u*5),0])}
  const drop=fall===null?[0,0,0]:plunge(ts,mine?0:1);p[1]+=drop[0];if(cheers){const b=max(0,ts-cheers.t-(mine?0:130))%2300/400,i=Math.floor(b);if(i<3)p[1]+=[.46,.32,.18][i]*sin(PI*(b-i))}
  l.push(['p'+o.i,p,(edit?.wear&&mine?view.yaw+.13:o.a)+drop[2]+(mine?spin9:0)+(mine&&search?.32*sin(ts*.013):0),1,drop[1]+.1*(1-s)*m+.08*(1-dig)*(mine&&search?1:0)+(o.sad&&ts-o.sad<2600?.14:0),wink(o.i,ts)])
 }
 return l
}
// The season dresses what belongs to the island, not what we made or what we play with.
const WEARS=/^(prop(?!10|12)|bench|wood|bloom|rocks|rope|bush|scroll|sprout|bud|flower)/;
function render(p,m,list,sea,ts){
 const u=n=>U1(p,n);g.useProgram(p);g.uniformMatrix4fv(u('view'),false,m);g.uniformMatrix4fv(u('light'),false,lm);
 g.uniform3fv(u('tints'),tints);g.uniform1f(u('time'),ts*.001);g.uniform4fv(u('season'),season);g.uniform1f(u('plant'),0);const any=season.some(v=>v);g.uniform1f(u('mood'),0);g.uniform1f(u('ghost'),0);g.uniform4f(u('crate'),0,0,0,0);g.uniform1f(u('crush'),0);g.uniform3fv(u('vent'),vent);g.uniform3fv(u('sky'),sky.slice(0,7).flat());g.uniform3fv(u('air'),sky[7]);g.uniform3fv(u('sun'),lightCam[2]);g.uniform3fv(u('cam'),basisNow[2]);g.uniform3f(u('islet'),90,90,0);
 const s=flights.find(s=>s.p&&!s.sunk)?.p;g.uniform3f(u('drop'),s?s[0]:0,s?s[2]:0,s?clamp(1.15-s[1]*.4,.25,1):0);
 g.uniform4fv(u('rip'),new Float32Array(Array.from({length:8},(_,i)=>{const r=rips[i];return r?[r.p[0],r.p[2],max(0,ts-r.t)/1000,r.power]:[0,0,0,0]}).flat()));
 g.uniform4f(u('actor'),0,0,0,0);g.uniform1f(u('grow'),1);g.uniform1f(u('squash'),0);g.uniform2f(u('lids'),0,0);g.uniform4f(u('vessel'),2.35*U,0,7.05*U,.5);
 g.clear(g.DEPTH_BUFFER_BIT|g.COLOR_BUFFER_BIT);
 const el=([a,n])=>g.drawElements(g.TRIANGLES,n,g.UNSIGNED_INT,a*4),put=([n,at,a,grow,sq,lid])=>{const r=parts[n];if(!r)return;if(any){g.uniform4fv(u('season'),WEARS.test(n)?season:none4);g.uniform1f(u('plant'),n==='bloom'||n==='prop1'?1:0)}g.uniform4f(u('actor'),...at,a);g.uniform1f(u('grow'),grow);g.uniform1f(u('squash'),sq||0);if(r.eye)g.uniform2f(u('lids'),r.eye,lid||0);el(r)};
 el([0,scenery]);el(parts.boat);if(sea)el(parts.sea);
 // Only the season most felt lets something fall.
 if(sea&&any&&!calm.matches){const i=season.indexOf(max(...season)),n=round(FALLS[i]*season[i]);if(n){g.uniform4fv(u('season'),season.map((v,j)=>+(j===i)));const[a,c]=parts.fall;g.drawElementsInstanced(g.TRIANGLES,c,g.UNSIGNED_INT,a*4,n)}}
 const mine=list[list.length-1];for(const o of list)if(o!==mine)put(o);
 if(sea&&mode==='walk'){g.depthFunc(g.GREATER);g.depthMask(false);g.uniform1f(u('ghost'),1);put(mine);g.uniform1f(u('ghost'),0);g.depthFunc(g.LESS);g.depthMask(true)}
 put(mine)
}
function frame(ts){
 requestAnimationFrame(frame);if(!running||gone||!g||document.hidden)return;if(!W||!H){size();if(!W)return}
 if(ts-was<14)return;const dt=clamp((ts-was)/1000,0,.05);
 // The fall moves on only with what is really shown: a phone busy drawing the island for the first time would otherwise skip past it.
 if(fall!==null&&ts>fall-60&&ts-was>110)fall=max(fall,min(ts,fall+ts-was-60));was=ts;
 stepSky(ts);stepSeason(dt);step(dt,ts);look(dt);const list=cast(ts);
 g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,2048,2048);render(depth,lm,list,false,ts);g.bindFramebuffer(g.FRAMEBUFFER,null);
 g.clearColor(...sky[1],1);g.viewport(0,0,can.width,can.height);render(main,matrix(basisNow,2*k/W,2*k/H,cx*2/W-1,1-cy*2/H,420),list,true,ts);
 seen=ts;tell('frame',ts)
}
return {PLAN,U,free,open:open9,
 init(canvas,looks,fn){can=canvas;tell=fn;looks0=looks;
  can.addEventListener('webglcontextlost',e=>{e.preventDefault();gone=true});return this.revive()},
 // Everything the phone had been given is given again. False when it still will not draw.
 revive(){setup(can);if(!g)return false;const w=worn;worn='';if(baseV)dress(w?JSON.parse(w):looks0);else build(looks0);if(!watched){watched=true;new ResizeObserver(size).observe(can)}size();gone=false;dirty=changed=true;return true},seen:()=>seen,well:()=>!!g&&!gone,
 start(){if(!running){running=true;was=performance.now()}if(!this.on){this.on=true;requestAnimationFrame(frame)}},stop(){running=false;fall=cheers=null},setSky,setSeason,dress,tint(l){l.forEach((c,i)=>tints.set(rgb(c),i*3))},
 edit(e){if(!e!==!edit||!e?.wear!==!edit?.wear){view.zoom=e?1:HOME9;view.px=view.pz=view.vx=view.vz=0}edit=e},spin(v){spin9+=v},drop(wait,fn){fall=performance.now()+wait;thuds=0;thud=fn},falling:()=>fall!==null,greet(on,one){cheers=on?{t:performance.now(),once:one}:null},gl:()=>!!g,canvas:()=>can,size:()=>[W,H],
 seat(){view.px=view.pz=view.vx=view.vz=0;folk[0].x=PLAN.start[0];folk[0].z=PLAN.start[1];folk[1].x=PLAN.mate[0];folk[1].z=PLAN.mate[1];for(const o of folk){o.path=[];o.a=cam.yaw}focus.x=me.x;focus.z=me.z},solid:()=>solids,house:()=>HOUSE,tall:objectTall,wide9:radius,reach(x,z,r){return passes(x,z,r)},redraw(){dirty=true},
 near9(){view.zoom=HOME9},going:()=>me.path.length>0||me.moved>.05||!!search||!!lift,jump(){me.hop=performance.now()},
 veil(v){Object.assign(veil,v)},plant(){veil.flag=false;veil.t=performance.now()},puff(){burst('chip',[PLAN.flag[0]*U,height(...PLAN.flag)+.3,PLAN.flag[1]*U],12,.8)},
 phone(i){me=folk[i];you=folk[1-i];near=null;focus.x=me.x;focus.z=me.z},
 push(x,z){pad.x=x;pad.z=z},mode(m){if(m===undefined)return mode;if(m==='walk'&&mode!=='walk'){focus.x=me.x;focus.z=me.z}if(m!==mode)view.zoom=m==='map'?HOME9:1;if(m!==mode)view.px=view.pz=view.vx=view.vz=0;mode=m;near=null;still=0;pad.x=pad.z=0;if(m!=='map')view.spin=0},room(t,b){room.top=t;room.bottom=b},
 scene(shells,things){const old=new Map(scene.shells.map(s=>[s.key,s]));scene.shells=shells.map(s=>old.get(s.key)?.got<1?old.get(s.key):{...s});const th=new Map(scene.things.map(o=>[o.id,o]));scene.things=things.map(o=>({...o,poke:th.get(o.id)?.poke}));grown.length=0;for(const o of things)if(o.r)grown.push([o.x,o.z,o.r]);if(seasonTo[3])grown.push(MAN);grid9=null},
 places(l){spots9=l},near:()=>near,refresh(){near=null},poke(id){const o=scene.things.find(o=>o.id===id);if(o)o.poke=performance.now()},
 search(id,win){const o=place9(id);me.path=[];me.a=Math.atan2(o.at[0]-me.x,o.at[1]-me.z);search={id,win,t:performance.now(),last:0}},lower(){lift=null},rustle(id){const o=place9(id),t0=performance.now();burst('chip',[o.at[0]*U,height(...o.at)+.7,o.at[1]*U],1,.5);const f=()=>{const u=(performance.now()-t0)/520;shake[id]=u<1?sin(u*26)*.035*(1-u):0;if(u<1)requestAnimationFrame(f)};f()},
 guide(id){birds=birds.filter(b=>!b.guide);if(id){const o=place9(id);birds.push({guide:true,t:0,p:[(me.x+.8)*U,0,(me.z-.5)*U],to:[o.stand[0]*U+.75,o.stand[1]*U-.1]})}},
 halt(){me.path=[]},goto(x,z){me.path=route([me.x,me.z],[x,z]);still=0;return me.path.length>0},fits,ground,
 cheer(i){folk[i].joy=folk[i].hop=performance.now()},sad(i){folk[i].sad=performance.now()},hop(i){folk[i].hop=performance.now()},
 burst(kind,x,z,n,y=.8){burst(kind,[x*U,height(x,z)+y,z*U],n)},
 me:()=>me,you:()=>you,put(x,z){me.x=x;me.z=z;me.path=[];still=0;focus.x=x;focus.z=z},
 // The game always looks out from the pier, wherever the view had wandered; afterwards the island is seen from its usual place.
 pier(on){view.px=view.pz=view.vx=view.vz=view.spin=0;view.home=false;trail=false;if(!on)view.zoom=HOME9;if(on){this.back=folk.map(o=>[o.x,o.z]);mode='skip';near=null;folk[0].x=.43;folk[1].x=-.43;for(const o of folk){o.z=6.62;o.a=0;o.path=[];o.moved=0}flights=[];rips=[]}else{mode='map';aimer=null;flights=[];folk.forEach((o,i)=>{if(this.back)[o.x,o.z]=this.back[i]})}},
 aimer(i){aimer=i},clearFlights(){flights=[]},zOf,
 // n touches of the water, then it sinks. With none it goes straight down.
 throw(n,who){
  const o=folk[who],from=palm(o),legs=[];let at=from,t=0;
  for(let i=0;i<=n;i++){const b=n?[o.x*U*.7+.25*sin(i*1.7),0,o.z*U+zOf(i)]:[o.x*U,0,o.z*U+1.5],d=b[2]-at[2],time=i?.17+.13*d:n?.42:.5;legs.push({a:at,b,t,time,high:i?.16+.3*d:n?.35:.75});t+=time;at=b}
  flights=flights.filter(s=>s.who!==who);flights.push({who,n,legs,i:0,start:performance.now(),p:from,spin:0});o.hop=performance.now()
 },
 view,rotate(x,y){view.home=false;view.goal=null;view.hold=0;view.yaw-=x;view.el=clamp(view.el+y,.5,1.35)},fling(v){view.spin=clamp(-v,-5,5)},zoom(q,x,y){
  const was=view.zoom,top=edit?.wear?1.7:mode==='walk'?2.4:3.4;view.zoom=clamp(was*q,mode==='walk'?.8:.7,max(top,1));
  // Drawing back brings the island home to the middle.
  if(q<1&&view.zoom<1.2){view.px*=q*q;view.pz*=q*q}
  // What lies between the fingers stays between them.
  if(x!==undefined&&goal9&&!edit?.wear){const r=goal9/was,d=1/(r*was)-1/(r*view.zoom);goal9=r*view.zoom;slide((x-W/2)*d,(y-goalY)*d/sin(cam.el))}
 },touch(n){active9=n},water:()=>'rgb('+sky[1].map(v=>Math.round(v*255)).join()+')',
 // The turn buttons: a tap is a quarter, holding keeps it going round.
 quarter(d){view.home=false;view.spin=0;view.goal=(view.goal??view.yaw)-d*PI/2},hold(d){view.home=false;view.spin=0;view.goal=null;view.hold=d},pan(x,y){const[a,b]=across(x,y);view.vx=view.vz=0;view.home=false;slide(a,b)},throw9(x,y){const[a,b]=across(x,y),d=max(1,hypot(a,b)/14);view.vx=a/d;view.vz=b/d},front(){view.px=view.pz=view.vx=view.vz=0;view.goal=null;view.hold=0;let y=(view.yaw+PI)%TAU;if(y<0)y+=TAU;view.yaw=cam.yaw=y-PI;view.home=true},
 at:(x,z,y=0)=>basisNow?project([x*U,height(x,z)+y,z*U]):[0,0],sea:(x,z,y=0)=>basisNow?project([x*U,y,z]):[0,0],scale:()=>k,height,sim(dt,ts){step(dt,ts)}}
})();
