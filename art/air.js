{
// The weather and light of the story, kept faint behind the words while the reader scrolls.
const read=document.getElementById('read'),calm=matchMedia('(prefers-reduced-motion:reduce)'),root=document.documentElement
// Every value runs from 0 to 1 and glides to what the scene, then each line reached in it (on), asks for.
// rain; still: time has stopped; dark: the lights are out; sun; dust; warm: lamps above; cold: a pale ceiling light; blue: the glow of Earth from below;
// gold: the train's headlights; violet: the light inside it; red; pass: lights sliding by, white if white; stars; slide: the stars turn sideways;
// float: the lanterns of the floating city; aurora; ember: the lights of Noxara far below; mist; pulse: a slow heartbeat at the edges.
// A line's effect starts when the reader gets to it: READ is how far down the screen people read. A smaller third value starts it later, after they have read it.
// Once, as the line is reached: flash is one soft flash of lightning, dip one dip of the lights.
const REST={rain:0,still:0,dark:0,sun:0,dust:0,warm:0,cold:0,blue:0,gold:0,violet:0,red:0,pass:0,white:0,stars:0,slide:0,float:0,aurora:0,ember:0,mist:0,pulse:0}
const OLD={rain:.7,warm:.5}, CITY={float:1,warm:.35}, QUIET={float:.35,dark:.3}, BAD={pulse:1,cold:.35,dark:.45}
const AIR={
  // Chapter 1: late morning sun, then the evening the rain comes.
  '01':{sun:1,dust:1},'02':{sun:.9,dust:.9},'03':{sun:.9,dust:.7},
  '04':{sun:.7,dust:1,on:[[/background sounds gradually fade/i,{sun:.2}],[/flash of a rainy/i,{sun:0,rain:.7,flash:1}],[/thumb across the bracelet/i,{sun:.15,rain:.3},.17],[/^phone notification/i,{sun:.7,rain:0}]]},
  '05':{sun:.6,dust:.6},
  '06':{sun:.55,dust:.5,on:[[/television becomes distant/i,{sun:.15}],[/i can hear rain/i,{sun:0,rain:.6}],[/pressure cooker/i,{sun:.55,rain:0},.11]]},
  '07':{sun:.8,dust:.3},'08':{sun:.55,dust:.3},'09':{warm:.45,dust:.2,dark:.15},
  '10':{warm:.3,dark:.3,on:[[/rumble of thunder/i,{warm:.1,flash:1}],[/dark clouds/i,{warm:0,dark:.5}]]},
  '11':{dark:.3,on:[[/the rain begins/i,{rain:.7}],[/flash of lightning/i,{flash:1}]]},
  '12':{rain:.7,dark:.25,on:[[/child.s laughter/i,{rain:.45,dark:.45}],[/^maya.*you okay/i,{rain:.8,dark:.25},.13],[/fade to black/i,{rain:0,dark:1}]]},
  // Chapter 2: the platform, and the minute time stops.
  '13':{rain:.3},'14':{rain:.35},'15':{rain:.4},'16':{rain:.45},'17':{rain:.5},'18':{rain:.8},
  '19':{rain:.85,on:[[/^once\.$/i,{dip:1}],[/^twice\.$/i,{dip:2}]]},
  '20':{rain:1,on:[[/flash of lightning/i,{flash:1}],[/electricity goes out/i,{dark:1}],[/emergency lights come on/i,{dark:.45},.13]]},
  '21':{rain:1,dark:.45},
  '22':{rain:1,dark:.45,still:1,on:[[/golden headlights/i,{gold:.6}],[/slowly enters/i,{gold:1}],[/dim purple lights/i,{gold:.35,violet:.6}],[/doors slide open/i,{gold:.1,violet:1}]]},
  '23':{rain:1,dark:.3,still:1,violet:1,on:[[/^i step inside/i,{rain:0,still:0}]]},
  '24':{dark:.3,violet:.8,on:[[/train begins moving/i,{pass:1}],[/fades into darkness/i,{pass:0,dark:.8,violet:.35}],[/transforms into heavy rainfall/i,{rain:1,violet:0}]]},
  // Chapter 3: the same rain, seven years earlier, with the old lamps on.
  '25':OLD,'26':{rain:.45,warm:.8},'27':{rain:.45,warm:.7},'28':{rain:.7,warm:.35,dark:.15},'29':{rain:.8,warm:.35,dark:.3},
  '30':{rain:.8,warm:.25,dark:.4,on:[[/golden headlights/i,{gold:.7}],[/train pulls in/i,{gold:1}],[/patch of purple light/i,{gold:.1,violet:1}]]},
  '31':{rain:.8,violet:1,dark:.4},
  '32':{dark:.45,on:[[/rain is falling again/i,{rain:.8}]]},
  '33':{warm:.4,dust:.4,dark:.2,on:[[/months pass/i,{warm:.15,dark:.4}],[/same door open/i,{warm:0,violet:.7}]]},
  // Chapter 4: an ordinary carriage with nothing at all outside.
  '34':{cold:.6},'35':{cold:.55,on:[[/directly behind the door/i,{cold:.3,dark:.4,dip:1}],[/nobody there/i,{cold:.45,dark:.2}]]},
  '36':{cold:.6},'37':{cold:.5,dark:.15},'38':{cold:.3,dark:.4},'39':{cold:.25,dark:.45},'40':{cold:.8},
  '41':{cold:.5,on:[[/^darkness\.$/i,{cold:.08,dark:1}]]},
  '42':{cold:.4,dark:.3},'43':{cold:.5,dark:.15},'44':{cold:.5,on:[[/door closes behind me/i,{cold:.3,dark:.4,dip:1}]]},'45':{cold:.45,dark:.25},
  // Chapter 5: lamplight inside, and Earth going away outside.
  '46':{warm:.4,on:[[/golden lamps casting/i,{warm:1}],[/faint blue light/i,{warm:.6,blue:.6}]]},
  '47':{warm:.3,blue:.4,on:[[/we.re in space/i,{stars:.8}]]},
  '48':{warm:.25,blue:.6,stars:.8},'49':{warm:.6,blue:.3,stars:.5},
  '50':{warm:.6,blue:.2,stars:.3,on:[[/golden lamps extinguish/i,{warm:0,blue:0,dark:.6}],[/standing among the stars/i,{stars:1}],[/glowing path/i,{gold:0,violet:.4}]]},
  '51':{stars:1,dark:.4,on:[[/carriage gradually returns/i,{stars:.3,dark:.1,warm:.6}]]},
  '52':{warm:.5,stars:.4,on:[[/flashing red/i,{red:.7,warm:.3}],[/stars slowly shift/i,{slide:1,stars:.8}],[/^the lights flicker/i,{dip:1}],[/planets vanish/i,{red:0,warm:.2,dark:.3}]]},
  '53':{warm:.3,stars:.6,dark:.15},
  '54':{warm:.15,stars:1,blue:.25,on:[[/tiny blue dot/i,{blue:.08}],[/no longer distinguish/i,{blue:0}],[/^cut to black/i,{stars:0,warm:0,dark:1}]]},
  // Chapter 6: lanterns drifting up through a city inside a train.
  '55':CITY,'56':CITY,'57':CITY,'58':CITY,'59':{float:.6,warm:.7},'60':{float:.6,warm:.6},'61':{float:.5,warm:.7},'62':{float:.5,warm:.5},'63':CITY,
  '64':{...CITY,on:[[/visit \d of/i,CITY],[/climbs through a layer of cloud/i,{mist:1}],[/sky full of stars/i,{float:0,warm:0,mist:.3,stars:1}],[/thin green line/i,{aurora:1}],[/last of the lights fades/i,{aurora:.15}]]},
  '65':{float:.8,warm:.5,on:[[/keep walking/i,QUIET]]},
  '66':QUIET,'67':QUIET,'68':QUIET,'69':QUIET,'70':{float:.5,warm:.2,dark:.15},'71':{float:.8,warm:.4},
  '72':{float:.6,warm:.3,on:[[/conversations die away/i,{float:.2,warm:.1,dark:.4}],[/^cut to black/i,{float:0,warm:0,dark:1}]]},
  // Chapter 7: a world without a sun, and what is under it.
  '73':{stars:.9,on:[[/stars are disappearing/i,{stars:.12,dark:.6}],[/a few lights appear/i,{ember:.5}],[/grown so enormous/i,{ember:1,mist:.5,stars:0,dark:.3}]]},
  '74':{mist:.9,ember:.4},'75':{mist:.6,ember:.4},'76':{mist:.5,ember:.5},'77':{pass:.9,ember:.9},'78':{pass:.7,ember:.8},
  '79':{ember:1,mist:.7},'80':{ember:.7,mist:.4},'81':{warm:.8,ember:.2},
  '82':{warm:.3,ember:.4,on:[[/in a grey coat/i,{warm:.1,dark:.35}],[/pink water/i,{red:.35,ember:.2}]]},
  '83':{mist:.5,ember:.3,dark:.3},
  '84':{dark:.4,mist:.4,ember:.15,on:[[/^three red lights/i,{red:.6}],[/lights turn white/i,{red:0,cold:.5}]]},
  '85':{cold:.45,dark:.4},
  '86':{dark:.65,cold:.1,on:[[/switches on the lights/i,{cold:.9,dark:.3}],[/^prices\.?$/i,{...BAD}]]},
  '87':BAD,'88':{...BAD,red:.25,on:[[/^officer.*release them/i,{red:0,pulse:.6}]]},'89':{...BAD,pulse:.6},
  '90':{cold:.4,dark:.35},'91':{cold:.8},
  '92':{dark:.4,cold:.25,on:[[/hear the rain again/i,{cold:0,rain:.7,still:0}],[/bruises beginning/i,{cold:.25,rain:0}]]},
  '93':{dark:.4,cold:.25},
  '94':{pass:1,white:1,dark:.3,on:[[/enormous cavern/i,{pass:0,ember:1,mist:.5}]]},
  '95':{cold:.35,ember:.5,mist:.3},'96':{cold:.7},'97':{cold:.25,dark:.35,dust:.3},
  '98':{cold:.3,dark:.4,dust:.3,on:[[/i.d never met her/i,{cold:.15,dark:.6}],[/because i was there/i,{cold:0,dust:0,dark:.85,rain:1,still:1}]]}
}
let want={...REST},show=0,mark=''
// spark: 1 is one soft flash of lightning, -1 one dip of the lights. Each fades by itself.
let spark=0,blink=0,hurry=2,frame=0,c,g,w=0,h=0,r=1,prev=0,shift=0,seen=scrollY
const READ=.27 // How far down the screen the middle of the line being read is.
function look(){
  // At the very end of the page the last lines can't rise that far, so the reading place comes down to them.
  const H=innerHeight,line=Math.max(H*READ-16,90),low=Math.max(0,H-line-Math.max(0,document.documentElement.scrollHeight-scrollY-H))
  // Lines shown over a full-screen picture count once they have been shown.
  const reached=(p,at)=>{const b=p.closest('.stage .beats');return b?[...b.children].indexOf(p)<=(window.storyBeats?.[head.dataset.r]?.line??-1):p.getBoundingClientRect().top<=(at?H*at:line)+low}
  let head=null;for(const x of read.querySelectorAll('h2[data-r]')){const p=x.previousElementSibling;if(head&&(p?.matches('.open:not(.moment)')?p:x).getBoundingClientRect().top>line+low)break;head=x}
  const id=head?.dataset.r||'',air=id.startsWith('scene-')&&AIR[id.slice(6)];show=air?1:0
  want={...REST};let dip=0,flash=0
  if(air){const {on=[],...base}=air;Object.assign(want,base)
    if(on.length)for(let e=head.nextElementSibling;e&&!(e.tagName==='H2'&&e.dataset.r);e=e.nextElementSibling)for(const p of e.matches('p')?[e]:e.querySelectorAll('p')){
      const c=on.find(c=>c[0].test(p.textContent.trim()));if(!c||!reached(p,c[2]))continue
      const {dip:d,flash:f,...set}=c[1];Object.assign(want,set);dip=d||dip;flash=f||flash}
    if(id==='scene-21'&&window.storyBeats?.[id]?.frozen)want.still=1}
  const next=id+':'+dip+':'+flash
  if(next!==mark){const [a,d,f]=mark.split(':');if(a===id){if(dip>+d)blink=-1.2;if(flash>+f)blink=1.2}mark=next} // Only as the reader reaches the line, not on a jump.
  if(show&&!frame)start()
}
const now={...REST,on:0},soft={...REST},R=Math.random,make=(n,f)=>Array.from({length:n},(_,i)=>({x:R(),y:R(),z:.35+.65*R()**1.6,n:i/n,s:R()*6.3,...f?.(i)}))
const drops=make(170),motes=make(60),stars=make(170),lanterns=make(46),embers=make(150),lamps=make(7,i=>({x:i/7+R()*.08,y:.12+.6*R(),z:.5+.5*R()}))
function start(){
  if(!c){c=document.createElement('canvas');c.id='air';c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';document.body.prepend(c);const css=document.createElement('style');css.textContent='.bar{background:color-mix(in srgb,var(--bg),#000004 var(--dim,0%))}';document.head.append(css);g=c.getContext('2d')}
  prev=performance.now();frame=requestAnimationFrame(draw)}
// The bar at the top darkens with the page.
let shaded=0;function shade(v){v=Math.round(v*100);if(v!==shaded)root.style.setProperty('--dim',(shaded=v)+'%')}
function glow(x,y,s,rgb,a,flat=1){if(a<.004)return;g.save();g.translate(x,y);g.scale(1,flat);const q=g.createRadialGradient(0,0,0,0,0,s);q.addColorStop(0,`rgba(${rgb},${a})`);q.addColorStop(.5,`rgba(${rgb},${a*.36})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(-s,-s,s*2,s*2);g.restore()}
const wrap=v=>v-Math.floor(v)
function draw(ms){
  const dt=Math.min(.05,(ms-prev)/1000),t=ms/1000;prev=ms
  now.on+=(show-now.on)*Math.min(1,dt*1.6)
  for(const k in REST){const v=want[k];// Twice eased, so a change starts gently and takes about five seconds; a sudden darkness takes two. After a jump to another scene it is quicker.
    const f=Math.min(1,dt*(k==='still'?1.5:k==='dark'&&v>now[k]?(v>.9?1.9:1.1):.8)*(hurry>0?3:1));soft[k]+=(v-soft[k])*f;now[k]+=(soft[k]-now[k])*f;if(Math.abs(v-now[k])+Math.abs(v-soft[k])<.003)now[k]=soft[k]=v}
  hurry-=dt
  blink*=Math.exp(-dt*1.5);if(Math.abs(blink)<.01)blink=0;spark+=(blink-spark)*Math.min(1,dt*6)
  shift+=scrollY-seen;if(Math.abs(scrollY-seen)>innerHeight){shift=0;hurry=1.5};seen=scrollY
  if(!show&&now.on<.01){g.clearRect(0,0,w,h);shade(0);frame=0;return}
  frame=requestAnimationFrame(draw)
  if(document.body.classList.contains('cinema')){shift=0;return} // A full-screen picture covers the page.
  const W=innerWidth,H=innerHeight,q=Math.min(devicePixelRatio||1,1.5),on=now.on
  if(w!==W||h!==H||r!==q){w=W;h=H;r=q;c.width=W*q;c.height=H*q}
  g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,W,H)
  const S=Math.max(W,H),wide=W>820,col=Math.min(340,W/2),up=shift/H
  // Everything small is fainter where the words are.
  const beside=x=>wide?.38+.62*Math.min(1,Math.max(0,(Math.abs(x-W/2)-col+30)/110)):.5
  const dim=Math.min(1,now.dark*.75+Math.max(0,-spark)*.7);shade(dim*on);if(dim>.005){g.fillStyle=`rgba(0,0,4,${dim*on})`;g.fillRect(0,0,W,H)}
  if(spark>0){const f=g.createLinearGradient(0,0,0,H);f.addColorStop(0,`rgba(150,180,235,${spark*.3})`);f.addColorStop(1,'rgba(150,180,235,0)');g.fillStyle=f;g.fillRect(0,0,W,H)}
  // Large, soft lights.
  const sway=Math.sin(t*.7)
  if(now.sun>.01){glow(-W*.02,-H*.05,S*.95,'255,186,96',.24*now.sun*on*(1+.06*Math.sin(t*.4)));g.save();g.translate(-W*.05,-H*.1);for(let i=0;i<3;i++){g.save();g.rotate(.62+i*.17+.012*Math.sin(t*.25+i*2));const b=g.createLinearGradient(0,0,S*1.1,0),a=(.05+.02*Math.sin(t*.5+i*1.7))*now.sun*on;b.addColorStop(0,`rgba(255,214,150,${a})`);b.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=b;g.beginPath();g.moveTo(0,0);g.lineTo(S*1.2,-S*.05);g.lineTo(S*1.2,S*.05);g.fill();g.restore()}g.restore()}
  if(now.warm>.01)for(const [i,x] of (wide?[.1,.5,.9]:[.12,.88]).entries())glow(W*x+sway*6*(i-1),-H*.03,S*.4,'255,176,88',.3*now.warm*on*(1+.05*Math.sin(t*2.1+i*2)+.03*Math.sin(t*5.3+i)))
  if(now.cold>.01){const buzz=1-.1*Math.max(0,Math.sin(t*.37)*Math.sin(t*1.3)*Math.sin(t*9));glow(W*.5,-H*.12,S*.75,'196,226,214',.16*now.cold*on*buzz,.8)}
  glow(W*.5,H*1.12,S*.85,'70,140,255',.42*now.blue*on*(1+.07*Math.sin(t*.6)),.5)
  const v=now.violet*on*(1+.08*Math.sin(t*.9));glow(-W*.05,H*.3,S*.6,'132,84,214',v*.17);glow(W*1.05,H*.8,S*.6,'132,84,214',v*.15)
  const rd=now.red*on*(.7+.3*Math.sin(t*2.2));glow(-W*.05,H*.5,S*.5,'214,48,40',rd*.2);glow(W*1.05,H*.5,S*.5,'214,48,40',rd*.2)
  // The heartbeat: two soft beats, then a rest, in time with the music there (one every 1.43 seconds).
  if(now.pulse>.01){const p=wrap(t/1.43),b=Math.exp(-p*7)+.55*Math.exp(-Math.max(0,p-.24)*9)*(p>.24),a=now.pulse*on*(.08+.24*b);for(const x of [-.04,1.04])glow(W*x,H*.5,S*(.42+.05*b),'150,26,34',a,1.5)}
  glow(W*1.02,H*.42,S*.55,'255,190,95',now.gold*.2*on)
  // Two headlights, close together and small at first, wider as the train comes in.
  {const y=H*(.4+.06*now.gold),d=W*(.012+.03*now.gold),x0=W*(wide?.9:.84),b=now.gold*on*(1-now.violet)*(wide?1:.5);for(const e of [-d,d]){glow(x0+e,y,S*(.02+.05*now.gold),'255,206,128',b*.4);glow(x0+e,y,S*(.006+.01*now.gold),'255,244,214',b*.85)}}
  if(now.pass>.01)for(const l of lamps){l.x-=dt*(.16+.5*now.white)*l.z*now.pass;if(l.x<-.25)l.x+=1.5;const k=now.white;glow(l.x*W,(l.y*(1-k)+.06*k)*H,S*.075*l.z,k>.5?'220,232,245':'255,205,140',.24*l.z*now.pass*on)}
  if(now.mist>.01)for(let i=0;i<3;i++)glow(W*(wrap(i/3+t*.006*(i+1))*1.6-.3),H*(.82+.08*Math.sin(t*.13+i*2)),S*.5,'140,160,184',.13*now.mist*on,.42)
  if(now.aurora>.01)for(let i=0;i<4;i++)glow(W*(.12+i*.26+.06*Math.sin(t*.3+i*1.7)),H*(.12+.05*Math.sin(t*.4+i)),S*.3,'70,230,160',.17*now.aurora*on*(.7+.3*Math.sin(t*.6+i*2.3)),.55)
  // Small things.
  const dot=(x,y,s,rgb,a)=>{g.fillStyle=`rgba(${rgb},${a})`;g.beginPath();g.arc(x,y,s,0,6.3);g.fill()}
  if(now.stars>.01)for(const d of stars){d.x=wrap(d.x+dt*(.0012+.03*now.slide)*d.z);d.y=wrap(d.y-up*.05*d.z);const x=d.x*W;const a=now.stars*on*beside(x)*(.75+.25*Math.sin(t*(.6+d.z)+d.s));dot(x,d.y*H,.6+1.1*d.z*d.z,'222,232,255',a*(.35+.65*d.z));if(d.z>.86)glow(x,d.y*H,9*d.z,'170,200,255',a*.4)}
  if(now.dust>.01)for(const d of motes){d.x=wrap(d.x+dt*.006*Math.sin(t*.3+d.s));d.y=wrap(d.y-dt*.011*d.z-up*.18*d.z);const x=d.x*W;dot(x,d.y*H,.7+1.3*d.z,'255,222,168',now.dust*on*beside(x)*(.12+.3*d.z)*(.6+.4*Math.sin(t*.7+d.s)))}
  if(now.float>.01)for(const d of lanterns){d.y=wrap(d.y-dt*.014*d.z-up*.2*d.z);const x=(d.x+.012*Math.sin(t*.35+d.s))*W,y=d.y*(H+80)-40,a=now.float*on*beside(x)*Math.min(1,d.y*6,(1-d.y)*6),k=d.n<.62?'255,196,112':d.n<.85?'112,220,206':'255,150,128';glow(x,y,8+16*d.z,k,a*(.2+.2*d.z));dot(x,y,1+1.4*d.z,k,a*(.35+.4*d.z)*(.8+.2*Math.sin(t+d.s)))}
  if(now.ember>.01)for(const d of embers){d.f=d.f??.45+.55*Math.sqrt(d.y);const x=d.x*W,y=wrap(d.f-up*.02*d.z)*H;if(y<H*.4)continue;const k=d.n%.2<.15?'255,178,92':'206,222,240',a=Math.min(1,Math.max(0,(now.ember-d.n)*6))*on*beside(x)*(.75+.25*Math.sin(t*(.8+d.z)+d.s));dot(x,y,.7+1.1*d.z,k,a*(.35+.6*d.z));if(d.z>.7)glow(x,y,7+9*d.z,k,a*.3)}
  // When time stops, each streak of rain draws in to a hanging drop.
  const run=1-now.still;g.lineCap='round'
  for(const d of drops){
    const a0=Math.min(1,Math.max(0,(now.rain-d.n)*8));d.y=wrap(d.y+dt*(.75+.9*d.z)*run-up*.22*d.z);if(a0<=0)continue
    const x=((d.x+.05*d.y+1)%1)*(W+40)-20,y=d.y*(H+120)-60,a=a0*on*(.1+.26*d.z)*beside(x)*(1+.7*now.still*(.6+.4*Math.sin(t*.8+d.s))),n=(16+42*d.z)*run
    g.strokeStyle=`rgba(176,203,238,${Math.min(.6,a)})`;g.lineWidth=(.6+.8*d.z)*(1+2.2*now.still)
    g.beginPath();g.moveTo(x,y);g.lineTo(x+n*.05,y+n+.1+4.5*now.still*d.z);g.stroke()}
  shift=0}
let wait=0;const soon=()=>{wait||=setTimeout(()=>{wait=0;look()},100)}
if(!calm.matches){addEventListener('scroll',soon,{passive:true});addEventListener('storybeat',soon);new MutationObserver(soon).observe(read,{childList:true,subtree:true});look()}
}
