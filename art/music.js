// Chapter music. Off until the reader turns it on; fades as they move between chapters.
// To add a chapter, put its track in art/ and add an entry to MUSIC.
{
const base=new URL('.',document.currentScript.src)
const MUSIC={'Chapter 1 — An Ordinary Summer':'chapter-1.m4a'}
const FADE=2.5,LEVEL=.8
const store={get:()=>{try{return localStorage.getItem('music')==='on'}catch{return false}},set:v=>{try{localStorage.setItem('music',v?'on':'off')}catch{}}}
const read=document.getElementById('read'),tracks={}
let want=store.get(),ctx,now=''
const css=document.createElement('style')
css.textContent='@media(max-width:480px){.bar{column-gap:8px}.bar #music{padding-inline:7px}.bar #music i{margin:0}#music span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}#music{white-space:nowrap}#music[aria-pressed=true]{color:var(--ink)}#music i{display:inline-flex;gap:2px;align-items:flex-end;height:11px;margin-right:8px}#music i s{width:2px;height:3px;background:currentColor;transition:height .3s}#music.playing i s{background:var(--red);animation:beat 1.6s ease-in-out infinite alternate}#music.playing i s:nth-child(2){animation-duration:1.1s}#music.playing i s:nth-child(3){animation-duration:2.1s}@keyframes beat{from{height:3px}to{height:11px}}@media(prefers-reduced-motion:reduce){#music.playing i s{animation:none;height:8px}}'
document.head.append(css)
const b=document.createElement('button');b.id='music';b.type='button'
const bars=document.createElement('i');bars.setAttribute('aria-hidden','true');bars.append(...[1,2,3].map(()=>document.createElement('s')))
const word=document.createElement('span');word.textContent='Music';b.append(bars,word);document.querySelector('.bar details').before(b)

const chapter=()=>{let g='';for(const h of read.querySelectorAll('h2.chap')){if(g&&h.getBoundingClientRect().top>innerHeight*.6)break;g=h.querySelector('small')?.textContent||g}return g}
function track(file){if(tracks[file])return tracks[file]
  const a=new Audio(new URL(file,base));a.loop=true;a.preload='auto'
  const g=ctx.createGain();g.gain.value=0;ctx.createMediaElementSource(a).connect(g).connect(ctx.destination)
  return tracks[file]={a,g,stop:0}}
function fade(t,to,s){const p=t.g.gain,n=ctx.currentTime;p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);p.linearRampToValueAtTime(to,n+s)}
function paint(){b.setAttribute('aria-pressed',want);b.classList.toggle('playing',!!(want&&now&&ctx?.state==='running'&&!tracks[now].a.paused))}
function sync(s=FADE){
  if(!ctx)return paint()
  const next=want&&!document.hidden?MUSIC[chapter()]||'':''
  if(next!==now){
    const old=tracks[now];now=next
    if(old){fade(old,0,s);clearTimeout(old.stop);old.stop=setTimeout(()=>old.a.pause(),s*1000+80)}
    if(next){const t=track(next);clearTimeout(t.stop);fade(t,LEVEL,s);t.a.play().then(paint,()=>{if(now===next)now='';paint()})}
  }
  paint()
}
// Browsers only allow sound after the reader taps or presses a key.
function wake(){ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume().then(()=>sync(),()=>{})}
b.onclick=()=>{want=!want;store.set(want);if(want)wake();else sync(.6)}
const first=e=>{if(b.contains(e.target))return;if(want)wake();removeEventListener('pointerup',first);removeEventListener('keydown',first)}
addEventListener('pointerup',first);addEventListener('keydown',first)
let tick=0;addEventListener('scroll',()=>{tick||=setTimeout(()=>{tick=0;if(ctx)sync()},250)},{passive:true})
document.addEventListener('visibilitychange',()=>sync(.4))
paint()
}
