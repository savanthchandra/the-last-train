// Chapter openings: a painted picture with depth, light and weather.
// To add a chapter, put its picture and depth map in art/ and add an entry to ART.
// Its fx is GLSL: move() shifts what is painted, light() adds light and weather on top.
{
const base=new URL('.',document.currentScript.src)
const px=(x,y)=>`vec2(${(x/1536).toFixed(5)},${(y/1024).toFixed(5)})`
const ART={
  'Chapter 1 — An Ordinary Summer':{img:'chapter-1.webp',depth:'chapter-1-depth.png',w:1536,h:1024,focus:[.5,.55],rest:.34,
    alt:'A sunlit bedroom in late morning. Someone is asleep, hidden under a blue blanket.',
    fx:`vec2 move(vec2 q){vec2 e=box(q,${px(514,100)},${px(612,424)},.012);vec3 l=texture2D(img,q).rgb;
 return q+e.x*e.y*smoothstep(.04,.2,l.g-l.b)*.0022*vec2(sin(t*.9+q.y*26.),cos(t*.7+q.x*31.));}
float dust(vec2 p,float n,float sp){p*=n;p+=vec2(t*.05,-t*.035)*sp;vec2 c=floor(p),f=fract(p)-.5;float h=hash(c);
 vec2 o=.32*vec2(sin(t*.3*sp+h*40.),cos(t*.23*sp+h*70.));float r=.02+.035*h;
 return step(.62,h)*smoothstep(r,0.,length(f-o))*(.45+.55*sin(t*.7+h*90.));}
vec3 light(vec3 c,vec2 q){
 float sun=smoothstep(.12,.42,c.r-c.b)*smoothstep(.45,.85,c.r);
 c*=1.+sun*.1*(sin(t*.55+q.x*7.)*.6+sin(t*.9+q.y*11.+q.x*5.)*.4);
 float along=q.x-.40,mid=.18+along*.62;float beam=smoothstep(0.,.12,along)*(1.-smoothstep(.2,.62,along))*(1.-smoothstep(.06,.26,abs(q.y-mid)));
 float d=dust(q*asp+look*1.5,16.,1.)+.7*dust(q*asp+look*.8+3.1,27.,.7);
 c+=vec3(1.,.86,.6)*d*(.1+.75*beam);
 float g=length((q-${px(674,498)})*asp),pu=.55+.45*sin(t*1.5);
 return c+vec3(1.,.1,.06)*pu*(.75*smoothstep(.0045,.0,g)+.22*smoothstep(.035,.0,g));}`},
  'Chapter 2 — Platform 7':{img:'chapter-2.webp',depth:'chapter-2-depth.png',w:1536,h:1024,focus:[.53,.5],rest:.16,
    alt:'A railway platform on a rainy night. Three friends sit on a bench under a clock that reads half past ten, near a warm tea stall. A little boy plays with a red toy car.',
    // Rain falls beyond the roof and the platform edge; the wet floor shimmers, steam curls and one tube light flickers.
    fx:`vec2 move(vec2 q){float wet=smoothstep(.63,.72,q.y);vec2 s=box(q,${px(304,398)},${px(344,458)},.008);
 q.x+=wet*.00045*sin(q.y*190.+t*1.7)*sin(q.y*61.-t*1.1);
 q.x+=s.x*s.y*.0028*sin(q.y*95.+t*1.9);return q;}
float drop(vec2 p,float n,float sp,float len){p.x+=p.y*.07;p*=vec2(n,n*len);float col=floor(p.x);p.y-=t*sp+hash(vec2(col,7.))*50.;
 float h=hash(vec2(col,floor(p.y)));vec2 f=fract(p);
 return step(.5,h)*smoothstep(.075,0.,abs(f.x-.5+.5*(h-.75)))*smoothstep(0.,.55,f.y)*smoothstep(1.,.72,f.y);}
vec3 light(vec3 c,vec2 q){
 float edge=q.y<.493?.9427-.309*q.y:.791+.364*(q.y-.493);
 float open=smoothstep(0.,.02,q.x-edge);
 vec2 p=q*asp+look;
 float r=.5*drop(p+.3,95.,3.6,.09)+.75*drop(p,58.,4.2,.075)+drop(p+.7,30.,4.8,.06);
 float glow=.35+.65*smoothstep(.62,.2,abs(q.y-.4));
 c+=vec3(.62,.75,.88)*r*open*.26*glow;
 vec2 b=box(q,${px(362,205)},${px(584,430)},.03);
 c+=vec3(.7,.75,.75)*(drop(p+1.7,110.,3.4,.09)+drop(p+.9,80.,3.8,.08))*b.x*b.y*.09;
 float splash=step(.975,hash(floor(q*asp*vec2(150.,260.))+floor(t*9.)))*smoothstep(.55,.8,q.y)*open;
 c+=vec3(.6,.75,.9)*splash*.22;
 float cyc=fract(t/11.),fl=step(.86,cyc)*step(.45,hash(vec2(floor(t*17.),3.)));
 vec2 u=(q-${px(1175,82)})*asp;float tube=smoothstep(.16,.0,length(u*vec2(.55,1.4)));
 c*=1.-fl*tube*.55;
 float warm=smoothstep(.1,.4,c.r-c.b)*(1.-smoothstep(.2,.34,q.x));
 c*=1.+warm*.05*(sin(t*2.3)+.6*sin(t*5.1));
 float g=length((q-${px(964,597)})*asp);
 return c+vec3(1.,.08,.05)*(.5+.5*sin(t*1.2))*.16*smoothstep(.045,0.,g);}`}
}
// Pictures inside a scene, placed just before the line that matches `line`.
// k goes from 0 to 1 as the reader scrolls the picture up; spin is the time since then.
const MOMENTS=[
  {scene:'scene-21',line:/happening again/i,img:'chapter-2-frozen.webp',depth:'chapter-2-frozen-depth.png',w:1536,h:1024,focus:[.72,.5],rest:.16,
    alt:'The same platform at midnight, dark and empty. Raindrops hang still in the air. Harry reaches towards one while two golden headlights appear down the tracks.',
    // Time has stopped: the rain never moves. Only the headlights, the air around the train and the clock do.
    fx:`#define TRAIN ${px(1327,440)}
#define CLOCK ${px(836,214)}
vec2 move(vec2 q){vec2 d=(q-TRAIN)*asp;float r=length(d);
 q+=d/max(r,.001)/asp*.0032*k*sin(r*150.-t*4.)*smoothstep(.05,.1,r)*smoothstep(.24,.13,r);
 vec2 s=box(q,${px(306,398)},${px(346,460)},.008);q.x+=s.x*s.y*.0028*sin(q.y*95.+t*1.9);return q;}
float hand(vec2 p,float a,float len,float w){vec2 d=vec2(sin(a),-cos(a));float h=clamp(dot(p,d),-.008,len);return smoothstep(w+.0012,w,length(p-d*h));}
vec3 light(vec3 c,vec2 q){
 vec2 p=(q-CLOCK)*asp;float r=length(p);
 if(r<.08&&abs(p.x)<.0125&&p.y<.014){vec2 m=p.y<-.014?vec2(p.x,-p.y):vec2(p.x+(p.x<0.?-.025:.025),p.y);c=texture2D(img,CLOCK+m/asp).rgb;}
 if(r<.075){float a=-spin*spin*.35/(1.+spin*.12);vec3 ink=vec3(.10,.085,.075);
  c=mix(c,ink,hand(p,a,.066,.0022));c=mix(c,ink,hand(p,a/12.,.043,.0034));c=mix(c,ink,smoothstep(.0075,.006,r));}
 vec2 d=(q-TRAIN)*asp;float far=length(d*vec2(1.,1.15));
 float gold=smoothstep(.05,.22,c.r-c.b);
 vec3 night=mix(vec3(.085,.098,.150),vec3(.122,.134,.192),smoothstep(.28,.46,q.y));
 c=mix(c,night,(1.-k)*smoothstep(.17,.10,far)*smoothstep(.512,.49,q.y));
 float track=smoothstep(.49,.52,q.y)*smoothstep(.74,.80,q.x);
 c=mix(c,dot(c,vec3(.333))*vec3(.32,.38,.54),(1.-k)*track*gold);
 float l=min(length((q-${px(1301,478)})*asp),length((q-${px(1356,478)})*asp)),b=k*(.92+.08*sin(t*7.)*sin(t*3.1));
 c+=vec3(1.,.74,.38)*b*(.5*smoothstep(.022,0.,l)+.2*smoothstep(.13,0.,l)*smoothstep(.13,0.,l));
 float blue=smoothstep(.12,.45,c.b-c.r);c*=1.+blue*.3*sin(t*2.1);
 float g=length((q-${px(1089,400)})*asp);c+=vec3(1.,.85,.6)*(.6+.4*sin(t*1.1))*.2*smoothstep(.035,0.,g);
 float car=length((q-${px(1023,634)})*asp);return c+vec3(1.,.1,.06)*(.5+.5*sin(t*1.2))*.16*smoothstep(.045,0.,car);}`}
]
// The page fades to these behind the text: [dark theme, light theme]. A scene can override its chapter.
const MOOD={
  'Chapter 1 —':['#1c150f','#faf4e9'], // late morning sun
  'Chapter 2 —':['#0b1422','#eef2f7'], // rain at night
  'scene-21':['#05070d','#ebedf3'],'scene-22':['#05070d','#ebedf3'], // time stops
  'scene-23':['#120d1d','#f0edf5'],'scene-24':['#120d1d','#f0edf5'], // the purple light of the train
  'Chapter 3 —':['#1a1422','#f6f1f6'], // an old memory
  'Chapter 4 —':['#0e1614','#eef3f0'], // cold carriage
  'Chapter 5 —':['#080d1f','#edf0f9'], // space
  'Chapter 6 —':['#0b1a1c','#ebf4f4'], // the city inside the train
  'Chapter 7 —':['#0c0f13','#eff0f2'], // a world without a sun
  other:['#12171b','#f3f5f6'] // Voss
}
const mood=(group,scene)=>MOOD[scene]||MOOD[Object.keys(MOOD).find(k=>group.startsWith(k))]||MOOD.other
const css=document.createElement('style')
css.textContent=`
@property --bg{syntax:'<color>';inherits:true;initial-value:#0f1416}
:root{--mute:light-dark(#555d61,#98a3a7);--soft:color-mix(in oklab,var(--bg),var(--ink) 7%);--line:color-mix(in oklab,var(--bg),var(--ink) 14%);transition:--bg 2s ease}
@media(prefers-reduced-motion:reduce){:root{transition:none}}
#read .open{position:relative;margin:0 0 44px;height:clamp(420px,76vh,820px);background:#12181b;overflow:hidden;color:#f4efe4}
#read .open img,#read .open canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 55%}
#read .open canvas{opacity:0;transition:opacity .6s}#read .open canvas.go{opacity:1}
#read .open::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,var(--shade),color-mix(in srgb,var(--shade) 45%,transparent) 26%,transparent 52%)}
#read .moment{margin:34px 0}#read .moment::after{display:none}
#read .open div{position:absolute;z-index:1;left:clamp(20px,4vw,48px);right:20px;bottom:clamp(24px,4vw,44px)}
#read .open span{display:block;font:600 14px/1.4 Inter,sans-serif;margin-bottom:8px}
#read .open b{display:block;font:300 clamp(38px,5.4vw,72px)/1.02 var(--serif);letter-spacing:-.02em;text-wrap:balance}
#read .open+h2.chap{margin-top:0;padding-top:0;border:0}
#read .open+h2.chap small{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
`
document.head.append(css)
const calm=matchMedia('(prefers-reduced-motion:reduce)')
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}'
const FS=fx=>`precision highp float;varying vec2 v;uniform sampler2D img,dep;uniform vec2 view,size,focus,look;uniform float t,rest,k,spin;
#define asp vec2(size.x/size.y,1.)
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 box(vec2 q,vec2 a,vec2 b,float e){return smoothstep(a,a+e,q)*(1.-smoothstep(b-e,b,q));}
${fx}
void main(){
 float a=view.x/view.y,b=size.x/size.y;vec2 s=a>b?vec2(1.,b/a):vec2(a/b,1.);s*=.94;
 vec2 u=(v-.5)*s+clamp(focus,s*.5+.025,1.-s*.5-.025);
 vec2 q=u;for(int i=0;i<4;i++)q=u-look*(texture2D(dep,q).r-rest);
 q=move(q);
 gl_FragColor=vec4(light(texture2D(img,q).rgb,q),1.);}`
const load=n=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=new URL(n,base)})

function make(a,group){
  const f=document.createElement('figure');f.className=group?'open':'open moment'
  const im=document.createElement('img');im.alt=a.alt;im.loading='lazy';im.style.objectPosition=a.focus.map(x=>x*100+'%').join(' ');im.src=new URL(a.img,base)
  const c=document.createElement('canvas');c.setAttribute('aria-hidden','true')
  f.append(im,c)
  f.style.setProperty('--shade',mood(group||'',a.scene)[0])
  if(group){const [num,...rest]=group.split(' — '),d=document.createElement('div');d.setAttribute('aria-hidden','true')
  const n=document.createElement('span'),b=document.createElement('b');n.textContent=num;b.textContent=rest.join(' — ');d.append(n,b);f.append(d)}
  if(!calm.matches)live(f,c,a).catch(()=>{}) // Without WebGL the still picture stays.
  return f
}

async function live(f,c,a){
  const g=c.getContext('webgl',{antialias:false,alpha:false});if(!g)return
  await new Promise(ok=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();ok()}},{rootMargin:'150% 0px'});o.observe(f)}) // Load it only when the reader gets near.
  const [im,dp]=await Promise.all([load(a.img),load(a.depth)])
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o}
  const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS(a.fx)));g.linkProgram(p);g.useProgram(p)
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'p');g.linkProgram(p);g.useProgram(p);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0)
  const U=n=>g.getUniformLocation(p,n)
  ;[im,dp].forEach((x,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,x)
    for(const [k,v] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v)})
  g.uniform1i(U('img'),0);g.uniform1i(U('dep'),1);g.uniform2f(U('size'),a.w,a.h);g.uniform2f(U('focus'),...a.focus);g.uniform1f(U('rest'),a.rest)
  const uv=U('view'),ul=U('look'),ut=U('t'),uk=U('k'),us=U('spin');let k=0,spin=0,prev=0,mx=0,my=0,x=0,y=0,on=false,id=0,lost=false
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true})
  const draw=ms=>{id=0;if(!on||lost)return
    const r=Math.min(devicePixelRatio||1,1.75),w=Math.round(f.clientWidth*r),h=Math.round(f.clientHeight*r)
    if(w&&h){if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
      const t=ms/1000,s=f.getBoundingClientRect().top/innerHeight
      k=Math.max(k,Math.min(1,Math.max(0,(.42-s)/.45)));if(k>.5)spin+=Math.min(.1,t-prev);prev=t
      g.uniform1f(uk,k*k*(3-2*k));g.uniform1f(us,spin%600)
      x+=(mx-x)*.05;y+=(my-y)*.05
      g.uniform2f(uv,w,h);g.uniform2f(ul,x*.022+Math.sin(t*.22)*.009,y*.012+Math.max(-1,Math.min(1,s))*.03);g.uniform1f(ut,t%3600);g.drawArrays(g.TRIANGLES,0,3);c.classList.add('go')}
    id=requestAnimationFrame(draw)}
  c.addEventListener('webglcontextlost',()=>{lost=true;c.classList.remove('go')})
  new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!id)id=requestAnimationFrame(draw)}).observe(f)
}

const read=document.getElementById('read'),main=document.querySelector('main'),made={}
// The picture runs from the reading column to the right edge of the window; on phones it fills the width.
function fit(){const r=read.getBoundingClientRect(),W=document.documentElement.clientWidth,phone=innerWidth<=820
  for(const f of read.querySelectorAll('.open')){f.style.marginRight=r.right-W+'px';f.style.marginLeft=phone?-r.left+'px':''
    if(f.classList.contains('moment'))continue
    f.style.marginTop=f===read.firstElementChild?'-'+getComputedStyle(main).paddingTop:'120px'
    f.nextElementSibling.style.scrollMarginTop=f.offsetHeight+44+54+'px'}}
function place(){for(const h of read.querySelectorAll('h2.chap')){const g=h.querySelector('small')?.textContent,a=ART[g]
  if(a&&!h.previousElementSibling?.classList.contains('open'))h.before(made[g]??=make(a,g))}
  for(const m of MOMENTS){if(m.el?.isConnected)continue
    let e=read.querySelector('[data-r="'+m.scene+'"]')?.nextElementSibling;while(e&&e.tagName!=='H2'&&!m.line.test(e.textContent))e=e.nextElementSibling
    if(e&&e.tagName!=='H2')e.before(m.el??=make(m))}
  fit()}
let tint='',wait=0
function paint(){let g='',id='';for(const h of read.querySelectorAll('h2[data-r]')){const p=h.previousElementSibling;if(id&&(p?.matches('.open:not(.moment)')?p:h).getBoundingClientRect().top>innerHeight*.55)break;id=h.dataset.r;g=h.querySelector('small')?.textContent||g}
  const [d,l]=mood(g,id),c='light-dark('+l+','+d+')';if(id&&c!==tint){tint=c;document.documentElement.style.setProperty('--bg',c)}}
addEventListener('scroll',()=>{wait||=setTimeout(()=>{wait=0;paint()},150)},{passive:true})
// The page calls this as it draws each heading, so jumps to a later scene land in the right place.
window.chapterArt=h=>{if(h.matches('.chap')||MOMENTS.some(m=>!m.el?.isConnected))place()}
new MutationObserver(()=>{place();paint()}).observe(read,{childList:true});new ResizeObserver(fit).observe(document.body);place();paint()
}
