// Chapter openings: a painted picture with depth, light and weather.
// To add a chapter, put its picture and depth map in art/ and add an entry to ART.
// Its fx is GLSL: move() shifts what is painted, light() adds light and weather on top.
{
const base=new URL('.',document.currentScript.src)
let jump=new URLSearchParams(location.search).has('test')&&window.startAt // A test link opens at its scene even for someone who hasn't read that far.
const px=(x,y)=>`vec2(${(x/1536).toFixed(5)},${(y/1024).toFixed(5)})`
// Turning blades inside a painted ceiling fan.
const FAN=`float fan(vec2 q,vec2 c,vec2 r){vec2 p=(q-c)/r;float l=length(p);return smoothstep(1.,.85,l)*smoothstep(.16,.32,l)*sin(atan(p.y,p.x)*3.-t*8.);}
`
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
 return c+vec3(1.,.08,.05)*(.5+.5*sin(t*1.2))*.16*smoothstep(.045,0.,g);}`},
  'Chapter 3 — The Disappearance':{img:'chapter-3.webp',depth:'chapter-3-depth.png',w:1536,h:1024,focus:[.59,.52],rest:.16,
    alt:'The same station seven years earlier, on a rainy night. Two children run across a warm, lamplit waiting hall towards a bookstall and a toy stall. To the right, a rusted barricade with a red warning lamp closes off a dark, overgrown platform.',
    // The hall is alive: rain on the windows, breathing lamps, drifting dust. Beyond the barricade only the rain and the red lamp move.
    fx:`vec2 move(vec2 q){float wet=smoothstep(.67,.76,q.y);
 q.x+=wet*.00045*sin(q.y*190.+t*1.7)*sin(q.y*61.-t*1.1);return q;}
float drop(vec2 p,float n,float sp,float len){p.x+=p.y*.07;p*=vec2(n,n*len);float col=floor(p.x);p.y-=t*sp+hash(vec2(col,7.))*50.;
 float h=hash(vec2(col,floor(p.y)));vec2 f=fract(p);
 return step(.5,h)*smoothstep(.075,0.,abs(f.x-.5+.5*(h-.75)))*smoothstep(0.,.55,f.y)*smoothstep(1.,.72,f.y);}
float dust(vec2 p,float n){p*=n;p+=vec2(t*.05,-t*.03);vec2 c=floor(p),f=fract(p)-.5;float h=hash(c);
 vec2 o=.32*vec2(sin(t*.3+h*40.),cos(t*.23+h*70.));
 return step(.62,h)*smoothstep(.02+.03*h,0.,length(f-o))*(.45+.55*sin(t*.7+h*90.));}
float lamp(vec2 q,vec2 at,float r){return smoothstep(r,0.,length((q-at)*asp));}
vec3 light(vec3 c,vec2 q){
 vec2 p=q*asp+look;float cold=smoothstep(.02,.09,c.b-c.r);
 vec2 w=box(q,${px(122,130)},${px(268,498)},.006),x=box(q,${px(336,208)},${px(430,452)},.006),y=box(q,${px(518,276)},${px(590,492)},.006);
 float panes=w.x*w.y+x.x*x.y+y.x*y.y;
 c+=vec3(.6,.7,.95)*(drop(p+1.7,110.,3.4,.09)+drop(p+.9,80.,3.8,.08))*panes*cold*.16;
 vec2 o=box(q,${px(1205,120)},${px(1492,535)},.02);
 c+=vec3(.62,.62,.95)*(.6*drop(p+.3,120.,3.2,.09)+drop(p,85.,3.8,.08))*o.x*o.y*smoothstep(.06,.17,c.b-c.r*.6)*.2;
 float hall=1.-smoothstep(.70,.715,q.x),warm=smoothstep(.1,.4,c.r-c.b)*hall;
 float cyc=fract(t/13.),dip=step(.9,cyc)*step(.5,hash(vec2(floor(t*15.),3.)));
 float a=lamp(q,${px(471,203)},.34),b=lamp(q,${px(712,322)},.2),d=lamp(q,${px(905,265)},.24),e=lamp(q,${px(969,346)},.2);
 c*=1.+warm*.05*(sin(t*1.3+q.x*6.)+.5*sin(t*3.1));
 c+=vec3(1.,.66,.28)*hall*(.1*a*a*(1.+.25*sin(t*1.7))+.09*b*b*(1.+.3*sin(t*2.1+2.))+.09*d*d*(1.+.3*sin(t*1.5+4.))+.08*e*e);
 c*=1.-dip*.4*d*hall;
 c+=vec3(1.,.8,.5)*(dust(p*1.+look,17.)+.7*dust(p+3.1,28.))*hall*(.05+.5*max(max(a,b),max(d,e)))*smoothstep(.75,.55,q.y);
 float beat=.5+.5*sin(t*1.5);vec2 r=(q-${px(1346,543)})*asp;
 c+=vec3(1.,.07,.05)*beat*(.3*smoothstep(.028,0.,length(r))+.16*smoothstep(.12,0.,length(r))*smoothstep(.12,0.,length(r)));
 float red=smoothstep(.12,.4,c.r-c.b)*smoothstep(.72,.75,q.y)*smoothstep(.83,.85,q.x);
 return c*(1.+red*.35*(beat*2.-1.));}`},
  'Chapter 4 — No Way Back':{img:'chapter-4.webp',depth:'chapter-4-depth.png',w:1536,h:1024,focus:[.506,.5],rest:.1,
    alt:'An ordinary train carriage at night: blue seats, luggage racks and ceiling fans. Harry, Maya and Ryan stand with their backs to us at the locked door at the far end. The windows are completely black.',
    // The carriage rocks, the fans turn and the lights falter now and then. The windows never change.
    fx:`vec2 move(vec2 q){q+=vec2(.0009*sin(t*1.3),.0011*sin(t*2.6)+.0005*sin(t*7.1));
 vec2 h=box(q,${px(1272,335)},${px(1346,496)},.012);q.x+=h.x*h.y*(q.y-.33)*.055*sin(t*1.9);return q;}
FANfloat tube(vec2 q,vec2 at,float r){return smoothstep(r,0.,length((q-at)*asp));}
vec3 light(vec3 c,vec2 q){
 float f=fan(q,${px(585,92)},${px(84,38)})+fan(q,${px(1035,94)},${px(86,41)})+fan(q,${px(633,233)},${px(54,24)})+fan(q,${px(938,232)},${px(54,24)})
  +fan(q,${px(667,310)},${px(38,15)})+fan(q,${px(891,311)},${px(38,15)})+fan(q,${px(691,355)},${px(27,11)})+fan(q,${px(863,354)},${px(27,11)});
 c*=1.+.3*f;
 float cyc=fract(t/12.),n=hash(vec2(floor(t*5.),3.)),dip=step(.88,cyc)*step(.5,n),far=step(.45,hash(vec2(floor(t*2.5),8.)));
 c+=vec3(.75,1.,.88)*(.07*tube(q,${px(780,107)},.3)+.05*tube(q,${px(778,219)},.2))*(1.+.12*sin(t*9.)*sin(t*2.3));
 c*=1.-.35*far*tube(q,${px(775,350)},.17);
 c*=1.-dip*.42;
 float red=smoothstep(.2,.45,c.r-c.g)*step(.8,q.x);return c*(1.+red*.25*sin(t*1.5));}`.replace('FAN',FAN)}
}
// Pictures inside a scene, placed just before the line that matches `line`.
// freeze, lights and smash are the lines where each change happens, counting from 0 (lights: the last line if left out). They drive fall 1→0, k 0→1 and broke 0→1.
// Without a stage, k goes from 0 to 1 as the reader scrolls the picture up. spin is the time since k passed halfway.
const MOMENTS=[
  {scene:'scene-21',line:/happening again/i,from:/looking at the rain/i,freeze:1,smash:3, // The rain stops on line 1 and the drop breaks on line 3.
    img:'chapter-2-frozen.webp',depth:'chapter-2-frozen-depth.png',w:1536,h:1024,focus:[.72,.5],pan:[.64,.775],rest:.16, // pan: on a narrow full screen, glide from the clock to the train.
   
    alt:'The same platform at midnight, dark and empty. Raindrops hang still in the air. Harry reaches towards one while two golden headlights appear down the tracks.',
    // Time has stopped: the rain never moves. Only the headlights, the air around the train and the clock do.
    fx:`#define TRAIN ${px(1327,440)}
#define CLOCK ${px(836,214)}
vec2 move(vec2 q){vec2 d=(q-TRAIN)*asp;float r=length(d);
 q+=d/max(r,.001)/asp*.0032*k*sin(r*150.-t*4.)*smoothstep(.05,.1,r)*smoothstep(.24,.13,r);
 vec2 s=box(q,${px(306,398)},${px(346,460)},.008);q.x+=s.x*s.y*.0028*sin(q.y*95.+t*1.9);return q;}
float drop(vec2 p,float n,float sp,float len){p.x+=p.y*.07;p*=vec2(n,n*len);float col=floor(p.x);p.y-=t*sp+hash(vec2(col,7.))*50.;
 float h=hash(vec2(col,floor(p.y)));vec2 f=fract(p);
 return step(.5,h)*smoothstep(.075,0.,abs(f.x-.5+.5*(h-.75)))*smoothstep(0.,.55,f.y)*smoothstep(1.,.72,f.y);}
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
 vec2 tip=(q-${px(1089,400)})*asp;float g=length(tip);
 if(broke>0.){vec2 e=box(q,${px(1076,382)},${px(1102,418)},.003);c=mix(c,texture2D(img,q+vec2(.019,.004)).rgb,e.x*e.y*min(1.,broke*8.));
  float o=1.-pow(1.-broke,3.);for(int i=0;i<9;i++){float n=float(i),a=n*.698+hash(vec2(n,2.));vec2 at=vec2(cos(a),sin(a))*(.012+.034*hash(vec2(n,5.)))*o;
   c+=vec3(1.,.9,.72)*.8*smoothstep(.0021+.0016*hash(vec2(n,9.)),0.,length(tip-at))*step(.001,o);}}
 c+=vec3(1.,.85,.6)*(.6+.4*sin(t*1.1))*.2*(1.-.75*broke)*smoothstep(.035,0.,g);
 if(fall>0.){float edge=q.y<.493?.9427-.309*q.y:.791+.364*(q.y-.493);vec2 p2=q*asp+look;
  c+=vec3(.62,.72,.92)*(.5*drop(p2+.3,95.,3.6,.09)+.75*drop(p2,58.,4.2,.075)+drop(p2+.7,30.,4.8,.06))*smoothstep(0.,.02,q.x-edge)*.3*fall;}
 float car=length((q-${px(1023,634)})*asp);return c+vec3(1.,.1,.06)*(.5+.5*sin(t*1.2))*.16*smoothstep(.045,0.,car);}`},
  {scene:'scene-29',line:/barricade is gone/i,from:/lights flicker/i,act:.65,freeze:1,lights:6,smash:10, // Dark on line 1, lamps from line 6, the open passage on line 10.
    img:'chapter-3-dark.webp',later:'chapter-3-open.webp',depth:'chapter-3-dark-depth.png',w:936,h:1024,focus:[.6,.46],pan:[.6,.72],rest:.16, // later: the same view without the barricade, swapped in once it is dark.
    alt:'The old waiting hall at one minute to midnight. The lights go out, then the lamps along the closed platform come on one by one. The barricade that blocked the way is gone.',
    fx:`#define P(x,y) (vec2(x-600.,y)/vec2(936.,1024.))
vec2 move(vec2 q){q.x+=smoothstep(.70,.78,q.y)*.0006*sin(q.y*190.+t*1.7)*sin(q.y*61.-t*1.1);return q;}
float drop(vec2 p,float n,float sp,float len){p.x+=p.y*.07;p*=vec2(n,n*len);float col=floor(p.x);p.y-=t*sp+hash(vec2(col,7.))*50.;
 float h=hash(vec2(col,floor(p.y)));vec2 f=fract(p);
 return step(.5,h)*smoothstep(.075,0.,abs(f.x-.5+.5*(h-.75)))*smoothstep(0.,.55,f.y)*smoothstep(1.,.72,f.y);}
float cut(vec2 q,vec2 a,vec2 b){vec2 p=(q-a)*asp,d=(b-a)*asp;return smoothstep(.0022,.0008,length(p-d*clamp(dot(p,d)/dot(d,d),0.,1.)));}
vec3 lampAt(vec2 q,vec2 at,float r,float n,vec3 c){
 float on=smoothstep(0.,.18,spin-n*.6)*k;on*=1.-.5*step(spin-n*.6,.5)*step(.5,fract((spin-n*.6)*5.));
 vec2 d=(q-at)*asp;float l=length(d),far=smoothstep(r*8.,0.,l),z=r/.026,wet=(.6*exp(-d.x*d.x/(r*r*2.6))+.4*exp(-d.x*d.x/.018))*smoothstep(.0,.12,d.y)*smoothstep(.62,.1,d.y);
 return on*(vec3(1.,.80,.46)*(.95*smoothstep(r*.55,r*.3,l)+.4*smoothstep(r*1.9,0.,l))+vec3(1.,.64,.28)*.15*z*far*far+c*vec3(1.,.70,.36)*(2.*z*far+3.4*z*wet*smoothstep(.45,.6,q.y)));}
vec3 light(vec3 c,vec2 q){
 c=mix(c,texture2D(later,q).rgb,smoothstep(.16,.04,fall));
 float hall=1.-smoothstep(P(1165.,0.).x,P(1173.,0.).x,q.x),pillar=box(q,P(1072.,150.),P(1170.,722.),.004).x*hall*box(q,P(1072.,0.),P(1170.,724.),.004).y;
 float cutS=max(max(cut(q,P(1084.,508.),P(1083.,532.)),cut(q,P(1094.,509.),P(1095.,531.))),cut(q,P(1084.,521.),P(1095.,519.)));
 cutS=max(cutS,max(cut(q,P(1100.,520.),P(1109.,519.)),cut(q,P(1104.,515.),P(1105.,525.))));
 cutS=max(cutS,max(max(cut(q,P(1115.,510.),P(1114.,531.)),cut(q,P(1125.,508.),P(1126.,532.))),cut(q,P(1115.,521.),P(1125.,520.))));
 cutS=max(cutS,cut(q,P(1084.,541.),P(1106.,539.)));
 c=mix(c,vec3(.80,.74,.60),cutS*.85);
 float lum=dot(c,vec3(.3,.55,.15)),dip=1.-.6*smoothstep(.25,.6,sin(t*2.3)*sin(t*5.1));
 vec3 lit=c*mix(1.,dip,hall),dark=mix(c*.34,min(lum,.4)*vec3(.17,.18,.28),hall);
 vec3 o=mix(dark,lit,fall);
 vec2 sky=box(q,P(1205.,120.),P(1492.,535.),.02);
 o+=vec3(.62,.62,.95)*(.6*drop(q*asp+look+.3,120.,3.2,.09)+drop(q*asp+look,85.,3.8,.08))*sky.x*sky.y*smoothstep(.06,.17,c.b-c.r*.6)*.17;
 vec3 g=vec3(0.),b=c*(1.-hall);
 g+=lampAt(q,P(1218.,262.),.026,0.,b)+lampAt(q,P(1262.,322.),.018,1.,b)+lampAt(q,P(1291.,363.),.0125,2.,b);
 g+=lampAt(q,P(1311.,391.),.009,3.,b)+lampAt(q,P(1326.,411.),.0065,4.,b)+lampAt(q,P(1338.,426.),.005,5.,b);
 g=1.-exp(-g*1.15);
 o+=g*(1.-hall)*mix(smoothstep(.60,.50,q.y)*.8+.2,1.25,broke);
 float all=k*smoothstep(0.,3.,spin);
 o+=c*vec3(1.,.82,.66)*(1.-hall)*broke*all*.45*smoothstep(.47,.56,q.y);
 o+=mix(vec3(lum),c,.45)*vec3(1.,.8,.55)*pillar*all*(.16+.5*smoothstep(P(1080.,0.).x,P(1168.,0.).x,q.x))+vec3(.8,.62,.4)*cutS*all*.35;
 vec2 r=(q-P(1346.,543.))*asp;float beat=.5+.5*sin(t*1.5);
 return o+vec3(1.,.07,.05)*beat*fall*(.3*smoothstep(.028,0.,length(r))+.16*smoothstep(.12,0.,length(r))*smoothstep(.12,0.,length(r)));}`},
  {scene:'scene-31',line:/everything turns white/i,from:/lights flicker so fast/i,act:.62,freeze:1,lights:2,smash:7,white:11,out:1, // The clock turns from line 2, the floor stretches on 7, the platform doubles on 9.
    img:'chapter-3-lost.webp',later:'chapter-2.webp',depth:'chapter-3-lost-depth.png',w:1536,h:1024,focus:[.5,.5],path:[[-1,.36],[4,.78],[7,.44],[9,.2],[10,.44]],rest:.2, // path: on a narrow screen, where to look from each line on. later: the station as it is seven years on.
    alt:'The closed platform at midnight, seven years ago. Hermione stands in the open door of a dark train, purple light behind her, reaching back. Harry runs towards her with his arm out. Raindrops hang still in the air.',
    fx:`#define CLOCK ${px(422,173)}
vec2 move(vec2 q){float e=broke*broke*(3.-2.*broke),D=.105*e+.02*e*sin(t*.5);q.x-=D*smoothstep(.47,.75+D,q.x);
 q.x+=smoothstep(.55,.62,q.y)*.0005*sin(q.y*190.+t*1.7)*sin(q.y*61.-t*1.1);return q;}
float drop(vec2 p,float n,float sp,float len){p.x+=p.y*.07;p*=vec2(n,n*len);float col=floor(p.x);p.y-=t*sp+hash(vec2(col,7.))*50.;
 float h=hash(vec2(col,floor(p.y)));vec2 f=fract(p);
 return step(.5,h)*smoothstep(.075,0.,abs(f.x-.5+.5*(h-.75)))*smoothstep(0.,.55,f.y)*smoothstep(1.,.72,f.y);}
float hand(vec2 p,float a,float len,float w){vec2 d=vec2(sin(a),-cos(a));float h=clamp(dot(p,d),-.008,len);return smoothstep(w+.0012,w,length(p-d*h));}
vec3 light(vec3 c,vec2 q){
 vec2 p=(q-CLOCK)*asp;float r=length(p);
 if(r<.075&&abs(p.x)<.0095&&p.y<.012&&p.y>-.056)c=texture2D(img,CLOCK+vec2(p.x+(p.x<0.?-.02:.02),p.y)/asp).rgb;
 if(r<.066){float a=-spin*spin*.35/(1.+spin*.12);vec3 ink=vec3(.07,.06,.07);
  c=mix(c,ink,hand(p,a,.056,.0019));c=mix(c,ink,hand(p,a/12.,.038,.003));c=mix(c,ink,smoothstep(.0065,.005,r));}
 float violet=smoothstep(.05,.22,min(c.r,c.b)-c.g),quick=1.-smoothstep(.2,1.2,at);
 c*=1.+violet*(.14*sin(t*1.7)+.05*sin(t*4.3)-quick*.55*smoothstep(-.1,.5,sin(t*13.)));
 vec2 door=(q-${px(1250,430)})*asp;c+=vec3(.62,.3,.85)*.11*smoothstep(.34,0.,length(door*vec2(1.,.75)))*(1.+.3*sin(t*1.7));
 float open=smoothstep(0.,.03,q.x-(.54-.5*q.y))*smoothstep(0.,.03,.43-(q.x-.417)*.72-q.y);vec2 u=q*asp+look;
 c+=vec3(.66,.66,.95)*(.5*drop(u+.3,95.,3.6,.09)+.75*drop(u,58.,4.2,.075)+drop(u+.7,30.,4.8,.06))*open*.3*fall;
 float twice=smoothstep(8.4,9.1,at)*(1.-smoothstep(10.2,10.8,at));
 vec2 g=(q-${px(205,800)})*.74+${px(655,545)};vec3 now=texture2D(later,g+vec2(.0015*sin(t*3.),0.)).rgb;
 c=mix(c,max(c*.55,now*1.15),twice*(.62+.1*sin(t*5.))*smoothstep(.98,.5,q.x));
 c*=1.-.97*smoothstep(.25,.5,at)*(1.-smoothstep(.55,.95,at)); // He shuts his eyes.
 float bolt=smoothstep(9.45,9.7,at)*(1.-smoothstep(9.75,10.3,at));c+=vec3(.55,.55,.75)*bolt*(.35+.6*smoothstep(.5,.0,q.y));
 float s=length((q-${px(514,449)})*asp);c+=vec3(1.,.08,.06)*(.5+.5*sin(t*1.5))*.3*smoothstep(.03,0.,s);
 return mix(c,vec3(.985,.975,1.),smoothstep(10.3,11.,at));}`},
  {scene:'scene-45',line:/^cut to black/i,from:/through the glass, we can still see/i,mute:/^cut to black/i,out:1,act:.65,freeze:3,lights:1,smash:9, // mute: a direction the picture carries out, so its words are not shown.
    img:'chapter-4-locked.webp',depth:'chapter-4-locked-depth.png',w:1536,h:1024,focus:[.53,.5],rest:.3,
    alt:'Seen over the shoulders of Ryan, Maya and Harry: the carriage they have just left, through the window of a locked door. Maya presses her palm to the glass. Her phone glows on an empty blue seat.',
    fx:`vec2 move(vec2 q){float hit=smoothstep(2.35,2.5,at)*(1.-smoothstep(2.5,3.,at));
 q+=vec2(.0035,.006)*hit*sin(t*42.);
 q.y+=(.0013*sin(t*2.6)+.0005*sin(t*7.1))*(1.-smoothstep(.22,.32,texture2D(dep,q).r));
 vec2 h=box(q,${px(832,262)},${px(876,378)},.01);q.x+=h.x*h.y*(q.y-.26)*.05*sin(t*1.9);return q;}
FANvec3 light(vec3 c,vec2 q){
 c*=1.+.3*(fan(q,${px(376,93)},${px(64,25)})+fan(q,${px(687,99)},${px(59,24)})+fan(q,${px(406,171)},${px(41,16)})+fan(q,${px(639,175)},${px(41,15)})+fan(q,${px(426,220)},${px(30,11)})+fan(q,${px(602,221)},${px(29,11)}));
 float cyc=fract(t/9.),dip=step(.86,cyc)*step(.5,hash(vec2(floor(t*5.),3.)));c*=1.-dip*.35;
 vec2 d=(q-${px(916,672)})*asp;float l=length(d*vec2(.8,1.)),pulse=.8+.2*sin(t*2.2),lit=.35+.65*k;
 vec3 glow=vec3(.5,.75,1.)*pulse*lit*(.3*smoothstep(.09,0.,l)+.13*smoothstep(.24,0.,l));
 vec3 o=c*mix(1.,.72,k*smoothstep(.12,.4,l))+glow;
 return o*(1.-smoothstep(0.,.35,broke))+(c*smoothstep(.05,.02,l)+glow)*smoothstep(0.,.35,broke)*(1.-smoothstep(.6,1.,broke));}`.replace('FAN',FAN)}
]
// The page fades to these behind the text: [dark theme, light theme]. A scene can override its chapter.
const MOOD={
  'Chapter 1 —':['#1c150f','#faf4e9'], // late morning sun
  'Chapter 2 —':['#0b1422','#eef2f7'], // rain at night
  'scene-21':['#05070d','#ebedf3'],'scene-22':['#05070d','#ebedf3'], // time stops
  'scene-23':['#120d1d','#f0edf5'],'scene-24':['#120d1d','#f0edf5'], // the purple light of the train
  'Chapter 3 —':['#1a1422','#f6f1f6'], // an old memory
  'scene-29':['#09080f','#eeedf3'],'scene-30':['#120d1d','#f0edf5'],'scene-31':['#120d1d','#f0edf5'], // the dark, then the train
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
#read .stage{position:relative;margin-top:60px;margin-bottom:60px}
#read .stage .open{position:sticky;top:0;height:100vh;height:100svh}
#read .stage .open::after{display:block;background:linear-gradient(to top,rgba(4,6,12,.86),rgba(4,6,12,.4) 32%,transparent 58%)}
#read .stage .beats{inset:auto 0 clamp(64px,13vh,130px);left:0;right:0;height:5em;font-size:clamp(24px,2.7vw,38px)}
#read .stage .beats p{position:absolute;inset:auto 0 0;margin:0 auto;width:min(24em,86vw);text-align:center;font:400 1em/1.35 var(--serif);text-wrap:balance;text-shadow:0 1px 18px #000a;opacity:0;translate:0 14px;transition:opacity .7s,translate .9s}
#read .stage .beats b{position:static;display:block;font:600 14px/1.4 Inter,sans-serif;letter-spacing:0;margin-bottom:6px;opacity:.75}
#read .stage .white::after{opacity:0}#read .stage .white .beats p{color:#1c1726;text-shadow:none}
#read .stage .beats p.on{opacity:1;translate:0 0;transition-delay:.35s}
.film .bar{transition:opacity .6s}.film.cinema:not(.peek) .bar:not(:focus-within){opacity:0;pointer-events:none}
.film #list-btn{display:block}
@media(min-width:821px){.film main{grid-template-columns:minmax(0,680px);justify-content:center}
.film nav{display:none;position:fixed;left:0;bottom:0;margin:0;width:340px;max-height:none;padding:20px 24px 40px max(24px,2vw);background:var(--bg);border-right:1px solid var(--line);z-index:2;overscroll-behavior:contain}
.film nav.open{display:block}.film nav.open button{margin-left:-12px;padding-inline:12px}
.film #read .open:not(.moment){height:calc(100svh - 54px);max-height:none}}
#read .open div{position:absolute;z-index:1;left:clamp(20px,4vw,48px);right:20px;bottom:clamp(24px,4vw,44px)}
#read .open span{display:block;font:600 14px/1.4 Inter,sans-serif;margin-bottom:8px}
#read .open b{display:block;font:300 clamp(38px,5.4vw,72px)/1.02 var(--serif);letter-spacing:-.02em;text-wrap:balance}
#read .open+h2.chap{margin-top:0;padding-top:0;border:0}
#read .open+h2.chap small{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
`
document.head.append(css)
const calm=matchMedia('(prefers-reduced-motion:reduce)')
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}'
const FS=fx=>`precision highp float;varying vec2 v;uniform sampler2D img,dep,later;uniform vec2 view,size,focus,look;uniform float t,rest,k,spin,broke,fall,at;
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
  const pics=await Promise.all([a.img,a.depth,...a.later?[a.later]:[]].map(load))
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o}
  const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS(a.fx)));g.linkProgram(p);g.useProgram(p)
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'p');g.linkProgram(p);g.useProgram(p);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0)
  const U=n=>g.getUniformLocation(p,n)
  ;pics.forEach((x,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,x)
    for(const [k,v] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v)})
  g.uniform1i(U('img'),0);g.uniform1i(U('dep'),1);g.uniform1i(U('later'),2);g.uniform2f(U('size'),a.w,a.h);g.uniform2f(U('focus'),...a.focus);g.uniform1f(U('rest'),a.rest)
  const uv=U('view'),ul=U('look'),ut=U('t'),uk=U('k'),us=U('spin'),ub=U('broke'),uf=U('fall'),ua=U('at'),uc=U('focus');let k=0,spin=0,at=-1,gx=a.path?.[0][1],prev=0,broke=0,fall=1,mx=0,my=0,x=0,y=0,on=false,id=0,lost=false
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1}},{passive:true})
  const draw=ms=>{id=0;if(!on||lost)return
    const r=Math.min(devicePixelRatio||1,1.75),w=Math.round(f.clientWidth*r),h=Math.round(f.clientHeight*r)
    if(w&&h){if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
      const t=ms/1000,s=f.getBoundingClientRect().top/innerHeight
      const dt=Math.min(.1,t-prev),go=f.beat;prev=t
      if(go){k+=((go.lights?1:0)-k)*Math.min(1,dt*1.1);broke=go.smash?Math.min(1,broke+dt*.8):0;fall=go.frozen?Math.max(0,fall-dt*.6):1}
      else{k=Math.max(k,Math.min(1,Math.max(0,(.42-s)/.45)));fall=0}
      const line=go?.line??-1,gap=line-at;at+=Math.sign(gap)*Math.min(Math.abs(gap),dt*Math.max(1.5,Math.abs(gap)*2)) // Glides from line to line.
      if(a.path){const to=(a.path.filter(p=>p[0]<=line).pop()||a.path[0])[1];gx+=(to-gx)*Math.min(1,dt*1.3);g.uniform2f(uc,gx,a.focus[1])}
      if(k>.5)spin+=dt;else if(go&&!go.lights)spin=0
      g.uniform1f(uk,k*k*(3-2*k));g.uniform1f(us,spin%600);g.uniform1f(ub,broke);if(f.beat&&a.pan)g.uniform2f(uc,a.pan[0]+(a.pan[1]-a.pan[0])*k*k*(3-2*k),a.focus[1]);g.uniform1f(uf,fall);g.uniform1f(ua,at)
      x+=(mx-x)*.05;y+=(my-y)*.05
      g.uniform2f(uv,w,h);g.uniform2f(ul,x*.022+Math.sin(t*.22)*.009,y*.012+Math.max(-1,Math.min(1,s))*.03);g.uniform1f(ut,t%3600);g.drawArrays(g.TRIANGLES,0,3);c.classList.add('go')}
    id=requestAnimationFrame(draw)}
  c.addEventListener('webglcontextlost',()=>{lost=true;c.classList.remove('go')})
  new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!id)id=requestAnimationFrame(draw)}).observe(f)
}

const read=document.getElementById('read'),main=document.querySelector('main'),made={}
// Pictures fill the width of the window.
function fit(){const r=read.getBoundingClientRect(),W=document.documentElement.clientWidth
  for(const x of read.querySelectorAll('.stage')){x.style.marginRight=r.right-W+'px';x.style.marginLeft=-r.left+'px'}
  for(const f of read.querySelectorAll('.open')){f.style.marginRight=r.right-W+'px';f.style.marginLeft=-r.left+'px'
    if(f.closest('.stage')){f.style.margin=0;continue}
    if(f.classList.contains('moment'))continue
    f.style.marginTop=f===read.firstElementChild?'-'+getComputedStyle(main).paddingTop:'120px'
    f.nextElementSibling.style.scrollMarginTop=f.offsetHeight+44+54+'px'}}
function place(){for(const h of read.querySelectorAll('h2.chap')){const g=h.querySelector('small')?.textContent,a=ART[g]
  if(a&&!h.previousElementSibling?.classList.contains('open'))h.before(made[g]??=make(a,g))}
  for(const m of MOMENTS){if(m.el?.isConnected)continue
    let e=read.querySelector('[data-r="'+m.scene+'"]')?.nextElementSibling;while(e&&e.tagName!=='H2'&&!m.line.test(e.textContent))e=e.nextElementSibling
    if(e&&e.tagName!=='H2'){m.el??=make(m);if(!calm.matches)stage(m,e);else e.before(m.el)}}
  fit()}
// Full screen: the picture stays still while the scene's own lines appear over it, one per stretch of scrolling.
// out: the scene ends on an empty screen, so that holds for a moment, then fades into the page as the next scene comes up over it.
const ACT=.8 // How many screens of scrolling each line gets, unless the moment sets its own act.
function stage(m,last){
  const lines=[last];while(!m.from.test(lines[0].textContent)){const p=lines[0].previousElementSibling;if(!p||p.tagName==='H2')break;lines.unshift(p)}
  const box=document.createElement('div'),text=document.createElement('div');box.className='stage';text.className='beats'
  const each=m.act||ACT;box.style.height=(m.out?(lines.length-1)*each+2.4:(lines.length+1.6)*each+1)*100+'svh';if(m.out)box.style.marginBottom='-80svh';lines[0].before(box);text.append(...lines)
  m.el.querySelector('.beats')?.remove();m.el.append(text);box.append(m.el);m.box=box;m.lines=lines;m.now=-2;m.el.beat={};setTimeout(act)} // Once the page has finished drawing and scrolling to its place.
let pinned=false
window.storyBeats={} // Where the reader is in each staged scene, for the music.
function act(){let inside=false;for(const m of MOMENTS){if(!m.box?.isConnected)continue
  const r=m.box.getBoundingClientRect(),i=r.top>0?-1:Math.floor(-r.top/innerHeight/(m.act||ACT)),n=m.lines.length
  const gone=m.out?Math.max(0,Math.min(1,(-r.top/innerHeight-(n-1)*(m.act||ACT)-.4)/.25)):0
  if(m.out){m.el.style.opacity=1-gone;m.box.style.pointerEvents=gone?'none':''}
  inside||=r.top<=0&&r.bottom>=innerHeight-1&&gone<.5
  if(i===m.now)continue;m.now=i
  m.lines.forEach((p,j)=>p.classList.toggle('on',j===Math.max(0,Math.min(i,n-1))&&i<n+1&&!m.mute?.test(p.textContent)))
  m.el.classList.toggle('white',i>=(m.white??1/0))
  m.el.beat=storyBeats[m.scene]={line:i,frozen:i>=m.freeze,smash:i>=m.smash,lights:i>=(m.lights??n-1)};dispatchEvent(new Event('storybeat'))}
  if(inside!==pinned){pinned=inside;document.body.classList.toggle('cinema',inside)}}
document.body.classList.add('film');addEventListener('scroll',act,{passive:true});addEventListener('resize',act)
// The bar returns when the mouse nears the top, or with a tap on the picture.
let peek=0;const show=()=>{document.body.classList.add('peek');clearTimeout(peek);peek=setTimeout(()=>document.body.classList.remove('peek'),2500)}
addEventListener('pointermove',e=>{if(pinned&&e.clientY<90)show()},{passive:true})
addEventListener('click',e=>{if(e.target.closest('.stage'))show()
  const n=document.getElementById('nav');if(n.classList.contains('open')&&!e.target.closest('#nav,#list-btn')){n.classList.remove('open');document.getElementById('list-btn').setAttribute('aria-expanded',false)}})
function land(){if(jump&&read.querySelector('h2[data-r]')){const id=jump;jump='';setTimeout(()=>document.querySelector('#nav [data-id="'+CSS.escape(id)+'"]')?.click(),60)}}
let tint='',wait=0
function paint(){let g='',id='';for(const h of read.querySelectorAll('h2[data-r]')){const p=h.previousElementSibling;if(id&&(p?.matches('.open:not(.moment)')?p:h).getBoundingClientRect().top>innerHeight*.55)break;id=h.dataset.r;g=h.querySelector('small')?.textContent||g}
  const [d,l]=mood(g,id),c='light-dark('+l+','+d+')';if(id&&c!==tint){tint=c;document.documentElement.style.setProperty('--bg',c)}}
addEventListener('scroll',()=>{wait||=setTimeout(()=>{wait=0;paint()},150)},{passive:true})
// The page calls this as it draws each heading, so jumps to a later scene land in the right place.
window.chapterArt=h=>{if(h.matches('.chap')||MOMENTS.some(m=>!m.el?.isConnected))place()}
new MutationObserver(()=>{place();paint();land()}).observe(read,{childList:true});new ResizeObserver(fit).observe(document.body);place();paint();land()
}
