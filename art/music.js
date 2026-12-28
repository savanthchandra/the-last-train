// Chapter music. Off until the reader turns it on; fades as they move between chapters.
// A chapter can change sound part-way: from is the scene where the next part begins, file '' is silence, fade is in seconds.
// To add a chapter, put its track in art/ as an MP3 (so its first part can play alone) and add an entry to MUSIC.
{
const base=new URL('.',document.currentScript.src)
const MUSIC={
  'Chapter 1 — An Ordinary Summer':[{file:'chapter-1.mp3'}],
  // The sounds of time stopping and the train arriving are below; all of it ends once Harry has boarded.
  'Chapter 2 — Platform 7':[{file:'chapter-2.mp3'},{from:'scene-23',file:'',fade:5}],
  // 11:59 PM: softer, with the hum of the train beside it (see humming). Silence when Harry wakes, then the tune returns, fainter, until the story is back on the train.
  'Chapter 3 — The Disappearance':[{file:'chapter-3.mp3',level:.65},{from:'scene-32',file:'',fade:2},{from:'scene-33',file:'chapter-3.mp3',level:.4,fade:5},{from:'scene-34',file:'',fade:5}],
  'Chapter 4 — No Way Back':[{file:'chapter-4.mp3'}],
  'Chapter 5 — Beyond Earth':[{file:'chapter-5.mp3'}],
  // The stranger's own quiet tune, from the black card until Noxara.
  'Chapter 6 — A World Within':[{file:'chapter-6.mp3'},{from:'scene-66',file:'chapter-6-stranger.mp3',level:.6,fade:4}],
  // A low heartbeat from the lit glass room until Kael arrives.
  // The old summer tune comes back while Harry looks at the photograph (see wanted).
  'Chapter 7 — Noxara':[{file:'chapter-7.mp3'},{from:'scene-86',file:'chapter-7-beneath.mp3',fade:3},{from:'scene-90',file:'chapter-7.mp3',fade:5}]
}
const FADE=2.5,LEVEL=.65
const store={get:()=>{try{return localStorage.getItem('music')==='on'}catch{return false}},set:v=>{try{localStorage.setItem('music',v?'on':'off')}catch{}}}
const read=document.getElementById('read'),tracks={}
let want=store.get(),ctx,now=''
const css=document.createElement('style')
css.textContent='@media(max-width:480px){.bar{column-gap:8px}.bar #music{padding-inline:7px}.bar #music i{margin:0}#music span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}#music{white-space:nowrap}#music[aria-pressed=true]{color:var(--ink)}#music i{display:inline-flex;gap:2px;align-items:flex-end;height:11px;margin-right:8px}#music i s{width:2px;height:3px;background:currentColor;transition:height .3s}#music.playing i s{background:var(--red);animation:beat 1.6s ease-in-out infinite alternate}#music.playing i s:nth-child(2){animation-duration:1.1s}#music.playing i s:nth-child(3){animation-duration:2.1s}@keyframes beat{from{height:3px}to{height:11px}}#music.loading i{animation:wait .8s ease-in-out infinite alternate}@keyframes wait{to{opacity:.25}}@media(prefers-reduced-motion:reduce){#music.playing i s{animation:none;height:8px}}'
document.head.append(css)
const b=document.createElement('button');b.id='music';b.type='button'
const bars=document.createElement('i');bars.setAttribute('aria-hidden','true');bars.append(...[1,2,3].map(()=>document.createElement('s')))
const word=document.createElement('span');b.append(bars,word);document.querySelector('.bar details').before(b)

const chapter=()=>{let g='';for(const h of read.querySelectorAll('h2.chap')){const p=h.previousElementSibling;if(g&&(p?.matches('.open')?p:h).getBoundingClientRect().top>innerHeight*.6)break;g=h.querySelector('small')?.textContent||g}return g}
// Tracks play from memory: Cloudflare Pages does not serve partial files, which Safari needs to stream audio.
// The first few seconds start at once; longer parts, then the full track, take over at the same moment.
const FIRST=80000
// Sounds that play along with the chapter's music. Rain dies away as time stops; the train arrives with its headlights.
const STAGE='Chapter 2 — Platform 7',PAST='Chapter 3 — The Disappearance'
const past=id=>{const h=read.querySelector('[data-r="'+id+'"]');return !!h&&h.getBoundingClientRect().top<innerHeight*.6}
// “I can feel a low humming” is line 5 of the staged part of Scene 29.
const humming=()=>{const b=window.storyBeats?.['scene-29'];return past('scene-29')&&!past('scene-32')&&(!b||b.line>=5)}
const LAYERS=[
  {file:'rain.mp3',wait:true,level:.35,in:2.5,out:()=>2,on:(b,g)=>g===STAGE&&!b?.frozen},
  {file:'hum.mp3',level:1.2,in:1.2,out:()=>past('scene-32')?2:past('scene-23')?5:.6,
    on:(b,g)=>g===STAGE?(b?b.lights:past('scene-22'))&&!past('scene-23'):g===PAST&&humming()}
]
function layers(){
  if(!ctx)return
  const g=chapter(),here=want&&!document.hidden,beat=window.storyBeats?.['scene-21']
  const clear=!now||!!tracks[now]?.src?.full // The whole track downloads first; the rain waits for it.
  if(here&&clear&&(g===STAGE&&past('scene-20')&&!past('scene-23')||g===PAST&&past('scene-28')&&!past('scene-32')))load(track('hum.mp3')).catch(()=>{}) // Ready before the train is.
  for(const l of LAYERS){const t=track(l.file),on=!!(here&&l.on(beat,g));if(on===!!t.live||on&&l.wait&&!clear)continue
    t.live=on;clearTimeout(t.stop)
    if(on){t.level=l.level;start(t,l.in).catch(()=>{t.live=false})}
    else if(t.src){const s=l.out(beat);fade(t,0,s);t.stop=setTimeout(()=>halt(t),s*1000+80)}}}
const active=t=>t.live||now===t.file
function track(file){return tracks[file]??={file,at:0,since:0,src:null,g:null,stop:0,buf:null,part:null}}
// Decoding needs no permission to play, so a track can be made ready before the reader taps.
const decoder=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,44100)
const decode=b=>new Promise((ok,no)=>decoder.decodeAudioData(b,ok,no))
function load(t){return t.buf??=(async()=>{
  const r=await fetch(new URL(t.file,base));if(!r.ok)throw Error(r.status)
  const parts=[],rd=r.body.getReader();let n=0,next=FIRST,whole=false
  const all=()=>{const o=new Uint8Array(n);let k=0;for(const x of parts){o.set(x,k);k+=x.length}return o.buffer}
  for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length
    if(n>=next){while(next<=n)next*=2;decode(all()).then(x=>{if(!whole){t.ready=x;t.part?.(x)}},()=>{})}}
  const x=await decode(all());whole=true;t.ready=null;return x})().catch(e=>{t.buf=null;throw e})}
function fade(t,to,s){const p=t.g.gain,n=ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.linearRampToValueAtTime(to,n+s)}
const OPEN=18000,DEEP=650 // Hz let through: everything, or only the low, muffled part.
function dive(t,under,s){t.under=!!under;if(!t.f)return;const p=t.f.frequency,n=ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.exponentialRampToValueAtTime(under?DEEP:OPEN,n+s)}
function play(t,buf,full){
  const n=ctx.currentTime+.03,s=ctx.createBufferSource(),g=ctx.createGain(),old=t.src
  s.buffer=buf;s.loop=full;s.full=full;s.g=g;s.connect(g).connect(t.g)
  if(old){t.at+=n-t.since;if(!old.full)t.at=Math.min(t.at,old.buffer.duration);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(1,n+.06);old.g.gain.setValueAtTime(1,n);old.g.gain.linearRampToValueAtTime(0,n+.06);old.stop(n+.1)}
  if(full)t.at%=buf.duration
  s.start(n,t.at);t.src=s;t.since=n}
function halt(t){if(!t.src)return;t.at+=ctx.currentTime-t.since;const d=t.src.buffer.duration;t.at=t.src.full?t.at%d:Math.min(t.at,d);t.src.stop();t.src=null;if(!active(t))t.buf=t.ready=null} // Frees the memory; the browser cache keeps the file.
async function start(t,s){
  if(!t.g){t.g=ctx.createGain();t.g.gain.value=0;t.f=ctx.createBiquadFilter();t.f.type='lowpass';t.f.Q.value=.5;t.f.frequency.value=t.under?DEEP:OPEN;t.g.connect(t.f).connect(ctx.destination)}
  const level=()=>t.level??LEVEL
  if(t.src)fade(t,level(),s)
  t.part=x=>{if(!active(t)||t.src?.full||x.duration<=(t.src?t.src.buffer.duration:t.at+2))return
    const fresh=!t.src;play(t,x,false);if(fresh){fade(t,level(),s);paint();layers()}}
  if(t.ready)t.part(t.ready)
  const buf=await load(t);if(!active(t)||t.src?.full)return
  const fresh=!t.src;play(t,buf,true);if(fresh)fade(t,level(),s);layers()}
const wanted=()=>{const b=window.storyBeats?.['scene-21']
  if(chapter()===STAGE&&!past('scene-23'))return {file:'chapter-2.mp3',...b?.lights?{fade:2,level:.48}:b?.frozen?{fade:2,level:.4,under:true}:{fade:FADE,level:LEVEL}} // Faint and underwater while time stands still; clear again under the train.
  if(chapter()===PAST&&!past('scene-32'))return {file:'chapter-3.mp3',fade:2,level:humming()?.48:LEVEL}
  if(window.storyBeats?.['scene-45']?.smash&&chapter().startsWith('Chapter 4'))return {file:'',fade:.8} // “Cut to black.”
  if(window.storyBeats?.['scene-97']?.line>=1&&past('scene-97')&&!past('scene-98'))return {file:'chapter-3.mp3',fade:4,level:.5}
  let p;for(const x of MUSIC[chapter()]||[]){const h=x.from&&read.querySelector('[data-r="'+x.from+'"]');if(!x.from||h&&h.getBoundingClientRect().top<innerHeight*.6)p=x}return p}
// On only counts once the browser lets sound through; until then the button offers to start it.
const awake=()=>want&&ctx?.state==='running'
function paint(){b.setAttribute('aria-pressed',awake());word.textContent=!awake()?'Play music':now&&!tracks[now].src?'Loading music…':'Music on';b.classList.toggle('loading',!!(want&&now&&!tracks[now].src));b.classList.toggle('playing',!!(want&&now&&ctx?.state==='running'&&tracks[now].src))}
function sync(s){
  if(!ctx)return paint()
  const part=want&&!document.hidden?wanted():null,next=part?.file||''
  s??=part?.fade||FADE
  if(next&&next===now&&part.level&&tracks[now].level!==part.level){const t=tracks[now];t.level=part.level;dive(t,part.under,s);if(t.src)fade(t,t.level,s)}
  if(next!==now){
    const old=tracks[now],out=Math.min(s,5);now=next
    if(old?.src){fade(old,0,out);clearTimeout(old.stop);old.stop=setTimeout(()=>halt(old),out*1000+80)}
    if(next){const t=track(next);t.level=part.level;dive(t,part.under,.05);clearTimeout(t.stop);start(t,s).then(paint,()=>{if(now===next)now='';paint()})}
  }
  layers()
  paint()
}
// Browsers only allow sound after the reader taps or presses a key.
function wake(){ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.onstatechange??=paint;ctx.resume().then(()=>sync(),()=>{})}
b.onclick=()=>{want=!awake();store.set(want);if(want)wake();else sync(.6)}
const first=e=>{if(b.contains(e.target))return;if(want)wake();removeEventListener('pointerup',first);removeEventListener('keydown',first)}
addEventListener('pointerup',first);addEventListener('keydown',first)
// Get the music ready early for readers who had it on last time, or who are about to press the button.
const warm=()=>{const f=!ctx&&wanted()?.file;if(f)load(track(f)).catch(()=>{})}
b.addEventListener('pointerenter',warm);b.addEventListener('focus',warm)
if(want)setTimeout(warm,1200)
// A jump across the story passes over other chapters: wait until the page slows down before changing the sound.
let tick=0,seen=scrollY
function settle(){const f=Math.abs(scrollY-seen)>innerHeight*1.5;seen=scrollY;tick=f?setTimeout(settle,250):0;if(!f&&ctx)sync()}
for(const e of ['scroll','storybeat'])addEventListener(e,()=>{tick||=setTimeout(settle,250)},{passive:true})
document.addEventListener('visibilitychange',()=>sync(.4))
paint()
}
