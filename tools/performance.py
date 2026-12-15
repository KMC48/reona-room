"""Add small synchronized movements to the existing portrait renderer."""
from pathlib import Path


def install(js, patch):
    room = Path(__file__).resolve().parents[1] / "room"
    helpers = (room / "performance.js").read_text("utf8") + "\n" + (room / "portrait-motion.js").read_text("utf8")
    marker = "function speechAperture(clock, now)"
    js = patch(js, marker, helpers + "\n" + marker)
    js = patch(js, "clock.media = player;", 'clock.media = player;\n  clock.vowels = clip[2] || "";')
    js = patch(js, "function createShyPortrait(portrait,mouthTile){",
               "function createShyPortrait(portrait,mouthTile,look){")
    js = patch(js, "const offset=7.1*H(", "const offset=7.1*look*H(")
    js = patch(js, "const sy=X(y+1.5,sourceTop", "const sy=X(y+1.5*look,sourceTop")
    js = patch(js, "shyPortrait=shyPortraits.get(o);\n  if(!shyPortrait){shyPortrait=createShyPortrait(o,h[2]);shyPortraits.set(o,shyPortrait);}",
               """let views=shyPortraits.get(o);
  if(!views){views=[];shyPortraits.set(o,views);}
  shyPortrait=views[look]??=createShyPortrait(o,h[2],look/5);""")
    js = patch(js, "paint(t,i,s,l=i,o=e){", """paint(t,i,s,l=i,o=e,widthStep=0,look=5,dx=0,dy=0){
  if(t!=="neutral" && t!=="wave") dx=dy=0;
""")
    js = patch(js, "f=[i>=.35,l>=.35]", "f=[Math.round(i*12),Math.round(l*12)]")
    js = patch(js, "${f[1]}/${v}`", "${f[1]}/${v}/${widthStep}/${look}/${dx}/${dy}`")
    js = patch(js, 'for(let e=0;e<2;e++)closedSmile?', '''glanceEyes(n.context,o,dx,dy);
for(let e=0;e<2;e++)closedSmile?''')
    js = patch(js, 'f[e]?m(c.blink[e]):"angry"===t?m(c.angry[e]):"cry"===t&&m(cryEyes[e]);',
               '''("angry"===t?m(c.angry[e]):"cry"===t&&m(cryEyes[e]),lowerLid(n.context,c.blink[e],e,f[e]));''')
    js = patch(js, 'm(frames(t==="cry" ? 3+Math.round(v*11/14) : v));',
               'm(articulateMouth(frames(t==="cry" ? 3+Math.round(v*11/14) : v),v ? widthStep : 0));')
    js = patch(js, "function Q(t){var s,k,C,P,U,O,D,X;",
               "const motion=portraitMotion();let lipSpread=0,phraseLevel=0;function Q(t){var s,k,C,P,U,D,X;")
    js = patch(js, "function Y(t){let a=e.getBoundingClientRect();",
               "function Y(t){motion.point(b,t.pointerType);let a=e.getBoundingClientRect();")
    js = patch(js, 'let $=()=>{T=0,M=0},q=e=>{"mouse"!==e.pointerType&&$()}',
               'let $=e=>{if(e.type==="pointercancel"||e.pointerType==="mouse"){T=0;M=0}}')
    js = patch(js, 'e.addEventListener("pointerup",q),', '')
    js = patch(js, 'e.removeEventListener("pointerup",q),', '')
    js = patch(js, "S=0,I=0,_=0,V=!0,photoRoll=0", "V=!0,photoRoll=0")
    js = patch(js, 'let er=1-Math.exp(-(7*K));S+=(T-S)*er,I+=(M-I)*er,_+=(S-_)*(1-Math.exp(-(2.6*K))),',
               'const [S,I,dx,dy]=motion.aim(b,K,T,M,ee.speaking,et);')
    js = patch(js, 'P=S,U=I,O=_,D=ea?', 'P=S,U=I,D=ea?')
    js = patch(js, '+(O-P)*7}', '}')
    js = patch(js, 'let en=e=>{let t=(b-j-e)/.18;return!et&&t>0&&t<1?Math.sin(Math.PI*t):0};',
               'const en=delay=>et?0:eyelid(b-j-delay);')
    js = patch(js, "let ei=ee.speaking?speechAperture(ee.clock.current,t):0;",
               """const [opening,spread]=ee.speaking&&!et ? articulation(ee.clock.current) : [1,0];
let ei=ee.speaking?speechAperture(ee.clock.current,t)*opening:0;
lipSpread+=(spread-lipSpread)*(1-Math.exp(-24*K));
phraseLevel+=(ei-phraseLevel)*(1-Math.exp(-5*K));
const gaze=ee.emotion==="shy"&&!et ? reactionLook(b-w) : 5;
""")
    js = patch(js, "i.paint(ee.emotion,en(0),N,en(.018),es)",
               "i.paint(ee.emotion,en(0),N,en(.008),es,et?0:Math.round(lipSpread),gaze,dx,dy)")
    js = patch(js, "ep=null,handFrame=null;",
               """ep=null,handFrame=null;
phraseGesture(eg,ee.emotion,b-w,phraseLevel);
motion.follow(eg,b,K,b-w,ee.emotion,phraseLevel);""")
    js = patch(js, "(i*a.headRoll+a.nod)*n-a.breath*r]",
               "(i*a.headRoll+a.nod)*n-a.breath*r-(a.lift?sleeveLift(e,t)*a.lift:0)]")
    return js
