"""Extend the shared face compositor used by the Canvas and WebGL renderers."""
from pathlib import Path


def install(js, replace):
    helper = (Path(__file__).resolve().parents[1] / "room/smile-render.js").read_text("utf8")
    js = replace(js, "function createStageSmile(portrait, happyTile, openTile) {",
                 helper + "\nfunction createToothSmile(portrait, happyTile, openTile, gentle) {")
    # The casual smile has a narrower opening and a slighter lift at the corners.
    # Keep the existing painted mouth geometry for both live variants.
    js = replace(js, "1+.12*xFade", "1+(gentle ? .116 : .12)*xFade")
    js = replace(js, "(smileEdge-seam)*lipMask", "(smileEdge-seam)*lipMask*(gentle ? .58 : 1)")
    js = replace(js, "(15.5+level/14*10)*arch", "(gentle ? 9.6+level/14*7 : 15.5+level/14*10)*arch")
    js = replace(js, "const toothHeight=4.8*toothMask;", """// Tiny variations in the edge and reflected light suggest teeth as a group.
      const join = gentle ? Math.pow(Math.max(0, Math.cos((sx - 535) * .56)), 7) : 0;
      const toothHeight = (gentle ? 7.3 - .8 * join : 4.8) * toothMask;""")
    js = replace(js, "const toothLight=H(.4,2.0,depth)*(.62+.38*arch);",
                 "const toothLight=H(.4,2.0,depth)*(.62+.38*arch)*(1-.16*join);")
    js = replace(js, "stageEyes=c.happy.map(liftStageSmileEye),",
                 "stageEyes=c.happy.map(liftStageSmileEye),smilingEyes=new WeakMap,")
    js = replace(js, '(t==="stageSmile"||previousEmotion==="stageSmile"||',
                 '(["happyTeeth","stageSmile","stageSmileClosed"].includes(t)||'
                 '["happyTeeth","stageSmile","stageSmileClosed"].includes(previousEmotion)||')
    js = replace(js, 'const liveSmile=t==="stageSmile";', '''const gentle = t === "happyTeeth";
const closedSmile = t === "stageSmileClosed";
const liveSmile = t === "stageSmile" || closedSmile;
if (gentle || t === "stageSmile") {
  let variants = smilingEyes.get(o);
  if (!variants) { variants = new Map(); smilingEyes.set(o, variants); }
  if (!variants.has(t)) variants.set(t, openSmileEyes(o, gentle ? 2.8 : 5.2));
  variants.get(t).forEach(m);
}''')
    js = replace(js, 'liveSmile?m(stageEyes[e]):"happy"===t?m(c.happy[e]):f[e]?m(c.blink[e]):',
                 'closedSmile?m(stageEyes[e]):"happy"===t?m(c.happy[e]):f[e]?m(c.blink[e]):')
    js = replace(js, 'if (v || liveSmile || t==="cry")', 'if (v || liveSmile || gentle || t==="cry")')
    js = replace(js, 'const style = t === "wave" ? "neutral" : t;',
                 'const style = liveSmile ? "stageSmile" : t === "wave" ? "neutral" : t;')
    js = replace(js, "liveSmile ? createStageSmile(o, h[3], h[6])",
                 "liveSmile || gentle ? createToothSmile(o, h[3], h[6], gentle)")
    return js
