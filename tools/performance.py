"""Add small synchronized movements to the existing portrait renderer."""
from pathlib import Path


def install(js, patch):
    helpers = (Path(__file__).resolve().parents[1] / "room/performance.js").read_text("utf8")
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
    js = patch(js, "paint(t,i,s,l=i,o=e){", "paint(t,i,s,l=i,o=e,widthStep=0,look=5){")
    js = patch(js, "${f[1]}/${v}`", "${f[1]}/${v}/${widthStep}/${look}`")
    js = patch(js, 'm(frames(t==="cry" ? 3+Math.round(v*11/14) : v));',
               'm(articulateMouth(frames(t==="cry" ? 3+Math.round(v*11/14) : v),v ? widthStep : 0));')
    js = patch(js, "function Q(t){var s,k,C,P,U,O,D,X;",
               "let lipSpread=0,phraseLevel=0;function Q(t){var s,k,C,P,U,O,D,X;")
    js = patch(js, "let ei=ee.speaking?speechAperture(ee.clock.current,t):0;",
               """const [opening,spread]=ee.speaking&&!et ? articulation(ee.clock.current) : [1,0];
let ei=ee.speaking?speechAperture(ee.clock.current,t)*opening:0;
lipSpread+=(spread-lipSpread)*(1-Math.exp(-24*K));
phraseLevel+=(ei-phraseLevel)*(1-Math.exp(-5*K));
const gaze=ee.emotion==="shy"&&!et ? reactionLook(b-w) : 5;
""")
    js = patch(js, "i.paint(ee.emotion,en(0),N,en(.018),es)",
               "i.paint(ee.emotion,en(0),N,en(.018),es,et?0:Math.round(lipSpread),gaze)")
    js = patch(js, "ep=null,handFrame=null;",
               "ep=null,handFrame=null;\nphraseGesture(eg,ee.emotion,b-w,phraseLevel);")
    js = patch(js, "(i*a.headRoll+a.nod)*n-a.breath*r]",
               "(i*a.headRoll+a.nod)*n-a.breath*r-(a.lift?sleeveLift(e,t)*a.lift:0)]")
    return js
