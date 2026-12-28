// Chapter music. Off until the reader turns it on; fades as they move between chapters.
// A chapter can change sound part-way: from is the scene where the next part begins, file '' is silence, fade is in seconds.
// To add a chapter, put its track in art/ as an MP3 (so its first part can play alone) and add an entry to MUSIC.
{
const base=new URL('.',document.currentScript.src)
const MUSIC={
  'Chapter 1 — An Ordinary Summer':[{file:'chapter-1.mp3'}],
  // 11:59 PM: “Background music gradually fades. The humming becomes louder.” It stops once Harry has boarded.
  'Chapter 2 — Platform 7':[{file:'chapter-2.mp3'},{from:'scene-20',file:'hum.mp3',fade:9},{from:'scene-23',file:'',fade:5}]
}
const FADE=2.5,LEVEL=.8
const store={get:()=>{try{return localStorage.getItem('music')==='on'}catch{return false}},set:v=>{try{localStorage.setItem('music',v?'on':'off')}catch{}}}
const read=document.getElementById('read'),tracks={}
let want=store.get(),ctx,now=''
const css=document.createElement('style')
css.textContent='@media(max-width:480px){.bar{column-gap:8px}.bar #music{padding-inline:7px}.bar #music i{margin:0}#music span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}#music{white-space:nowrap}#music[aria-pressed=true]{color:var(--ink)}#music i{display:inline-flex;gap:2px;align-items:flex-end;height:11px;margin-right:8px}#music i s{width:2px;height:3px;background:currentColor;transition:height .3s}#music.playing i s{background:var(--red);animation:beat 1.6s ease-in-out infinite alternate}#music.playing i s:nth-child(2){animation-duration:1.1s}#music.playing i s:nth-child(3){animation-duration:2.1s}@keyframes beat{from{height:3px}to{height:11px}}#music.loading i{animation:wait .8s ease-in-out infinite alternate}@keyframes wait{to{opacity:.25}}@media(prefers-reduced-motion:reduce){#music.playing i s{animation:none;height:8px}}'
document.head.append(css)
const b=document.createElement('button');b.id='music';b.type='button'
const bars=document.createElement('i');bars.setAttribute('aria-hidden','true');bars.append(...[1,2,3].map(()=>document.createElement('s')))
const word=document.createElement('span');word.textContent='Music';b.append(bars,word);document.querySelector('.bar details').before(b)

const chapter=()=>{let g='';for(const h of read.querySelectorAll('h2.chap')){const p=h.previousElementSibling;if(g&&(p?.matches('.open')?p:h).getBoundingClientRect().top>innerHeight*.6)break;g=h.querySelector('small')?.textContent||g}return g}
// Tracks play from memory: Cloudflare Pages does not serve partial files, which Safari needs to stream audio.
// The first part starts at once, then the full track takes over at the same moment.
const FIRST=240000
// The rain lies under the music in one chapter and stops dead when time does. Only in the full-screen test for now.
const RAIN={file:'rain.mp3',in:'Chapter 2 — Platform 7'},TRY=new URLSearchParams(location.search).has('test')
const past=id=>{const h=read.querySelector('[data-r="'+id+'"]');return !!h&&h.getBoundingClientRect().top<innerHeight*.6}
let wet=false
function weather(){
  if(!TRY||!ctx)return
  const on=want&&!document.hidden&&chapter()===RAIN.in&&!window.storyBeat?.frozen
  if(on===wet)return;wet=on;const t=track(RAIN.file)
  if(on){clearTimeout(t.stop);t.live=true;start(t,2.5)}
  else{t.live=false;const s=window.storyBeat?.frozen?.05:1.5;if(t.src){fade(t,0,s);clearTimeout(t.stop);t.stop=setTimeout(()=>halt(t),s*1000+80)}}}
const active=t=>t.live||now===t.file
function track(file){return tracks[file]??={file,at:0,since:0,src:null,g:null,stop:0,buf:null,part:null}}
function load(t){return t.buf??=(async()=>{
  const r=await fetch(new URL(t.file,base));if(!r.ok)throw Error(r.status)
  const parts=[],rd=r.body.getReader();let n=0,sent=false
  const all=()=>{const o=new Uint8Array(n);let k=0;for(const x of parts){o.set(x,k);k+=x.length}return o.buffer}
  for(;;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length
    if(!sent&&n>=FIRST&&!t.at){sent=true;ctx.decodeAudioData(all()).then(x=>t.part?.(x),()=>{})}}
  return ctx.decodeAudioData(all())})().catch(e=>{t.buf=null;throw e})}
function fade(t,to,s){const p=t.g.gain,n=ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.linearRampToValueAtTime(to,n+s)}
function play(t,buf,full){
  const n=ctx.currentTime+.03,s=ctx.createBufferSource(),g=ctx.createGain(),old=t.src
  s.buffer=buf;s.loop=full;s.full=full;s.g=g;s.connect(g).connect(t.g)
  if(old){t.at+=n-t.since;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(1,n+.06);old.g.gain.setValueAtTime(1,n);old.g.gain.linearRampToValueAtTime(0,n+.06);old.stop(n+.1)}
  if(full)t.at%=buf.duration
  s.start(n,t.at);t.src=s;t.since=n}
function halt(t){if(!t.src)return;t.at+=ctx.currentTime-t.since;if(t.src.full)t.at%=t.src.buffer.duration;t.src.stop();t.src=null;if(!active(t))t.buf=null} // Frees the memory; the browser cache keeps the file.
async function start(t,s){
  if(!t.g){t.g=ctx.createGain();t.g.gain.value=0;t.g.connect(ctx.destination)}
  if(t.src)fade(t,LEVEL,s)
  t.part=x=>{if(!active(t)||t.src)return;play(t,x,false);fade(t,LEVEL,s);paint()}
  const buf=await load(t);if(!active(t)||t.src?.full)return
  const fresh=!t.src;play(t,buf,true);if(fresh)fade(t,LEVEL,s)}
const wanted=()=>{const b=window.storyBeat;if(b?.frozen&&chapter()===RAIN.in&&!past('scene-23'))return b.lights?{file:'hum.mp3',fade:4}:{file:'',fade:.12} // Time stops: silence, until the train.
  let p;for(const x of MUSIC[chapter()]||[]){const h=x.from&&read.querySelector('[data-r="'+x.from+'"]');if(!x.from||h&&h.getBoundingClientRect().top<innerHeight*.6)p=x}return p}
function paint(){b.setAttribute('aria-pressed',want);b.classList.toggle('loading',!!(want&&now&&!tracks[now].src));b.classList.toggle('playing',!!(want&&now&&ctx?.state==='running'&&tracks[now].src))}
function sync(s){
  weather()
  if(!ctx)return paint()
  const part=want&&!document.hidden?wanted():null,next=part?.file||''
  s??=part?.fade||FADE
  if(next!==now){
    const old=tracks[now],out=Math.min(s,5);now=next
    if(old?.src){fade(old,0,out);clearTimeout(old.stop);old.stop=setTimeout(()=>halt(old),out*1000+80)}
    if(next){const t=track(next);clearTimeout(t.stop);start(t,s).then(paint,()=>{if(now===next)now='';paint()})}
  }
  paint()
}
// Browsers only allow sound after the reader taps or presses a key.
function wake(){ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume().then(()=>sync(),()=>{})}
b.onclick=()=>{want=!want;store.set(want);if(want)wake();else sync(.6)}
const first=e=>{if(b.contains(e.target))return;if(want)wake();removeEventListener('pointerup',first);removeEventListener('keydown',first)}
addEventListener('pointerup',first);addEventListener('keydown',first)
let tick=0;addEventListener('scroll',()=>{tick||=setTimeout(()=>{tick=0;if(ctx)sync()},250)},{passive:true})
addEventListener('storybeat',()=>{if(ctx)sync()})
document.addEventListener('visibilitychange',()=>sync(.4))
paint()
}
