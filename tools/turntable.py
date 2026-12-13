"""Add a standalone outfit viewer below the two message collections."""
import json
from pathlib import Path

from room_target import PREFIX


ROOT = Path(__file__).resolve().parents[1]


def frames(hair_labels, fingerprint):
    sources = {}
    for outfit in ("tshirt", "uniform"):
        sources[outfit] = {}
        for hair in hair_labels:
            prefix = outfit if hair == "long" else f"{outfit}-{hair}"
            urls = []
            for angle in range(0, 360, 45):
                # Reuse the original full-length fronts. Short and twin-tail portraits
                # in the live wardrobe are partial overlays, so use their assembled fronts.
                path = (f"wardrobe/{outfit}.webp" if not angle and hair == "long"
                        else f"wardrobe/turn/{prefix}-{angle}.webp")
                urls.append(PREFIX + path + "?v=" + fingerprint((ROOT / path).read_bytes())[:10])
            sources[outfit][hair] = urls
    return sources


def install(js, html, replace, fingerprint, hair_labels):
    viewer = (ROOT / "room/turntable.js").read_text("utf8")
    sources = json.dumps(frames(hair_labels, fingerprint), separators=(",", ":"))
    component = viewer + "\nconst turntableFiles=" + sources + """;
function TurntableDialog({scene, light, outfit, hair, dismiss}) {
  const dialog = (0,n.useRef)(null);
  (0,n.useLayoutEffect)(() => {
    const view = dialog.current;
    mountTurntable(view, turntableFiles, roomBackgroundOptions, scene, light, outfit, hair);
    view.showModal();
    return () => view.replaceChildren();
  }, []);
  return (0,r.jsx)("dialog", {ref:dialog, className:"turn-view", "aria-labelledby":"turn-title", onClose:dismiss});
}
"""
    js = replace(js, "function AppearancePicker(", component + "function AppearancePicker(")
    anchor = "const mobileStage = useMobileStage();"
    js = replace(js, anchor, anchor + "\nconst [turnOpen, setTurnOpen] = (0,n.useState)(false);")
    # conversation_entry rebuilds the panel through the start of the notes on each build.
    # Render the same entrance before hydration so that sections below it don't shift.
    title = "360°回転"
    guide = "※ Tシャツとブレザーのみ"
    orbit = "M8 17C4 16 2 14 2 12c0-3 4.5-5.5 10-5.5S22 9 22 12c0 3-4 5.5-10 5.5m3-3-3 3 3 3"
    entry = f"""(0,r.jsxs)("section",{{className:"turn-entry","aria-labelledby":"turn-entry-title",children:[
      (0,r.jsx)("h2",{{id:"turn-entry-title",children:(0,r.jsxs)("button",{{
        type:"button",className:"turn-launch","aria-haspopup":"dialog","aria-describedby":"turn-guide",
        onClick:()=>setTurnOpen(true),children:[
          (0,r.jsx)("svg",{{viewBox:"0 0 24 24","aria-hidden":true,children:(0,r.jsx)("path",{{d:"{orbit}"}})}}),
          "{title}"]}})}}),
      (0,r.jsx)("p",{{id:"turn-guide",children:"{guide}"}})
    ]}}),"""
    markup = (
        '<section class="turn-entry" aria-labelledby="turn-entry-title"><h2 id="turn-entry-title">'
        '<button type="button" class="turn-launch" aria-haspopup="dialog" aria-describedby="turn-guide">'
        f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="{orbit}"></path></svg>{title}</button></h2>'
        f'<p id="turn-guide">{guide}</p></section>'
    )
    notes = '(0,r.jsx)("ul",{className:"connection-note"'
    js = replace(js, notes, entry + notes)
    html = replace(html, '<ul class="connection-note">', markup + '<ul class="connection-note">')
    layout = '(0,r.jsxs)("div",{className:"room-layout",children:['
    js = replace(js, layout, """turnOpen&&(0,r.jsx)(TurntableDialog,{
      scene:roomScene, light:towerLight, outfit:C==="uniform"?"uniform":"tshirt", hair:hairStyle,
      dismiss:()=>{ setTurnOpen(false); focusRoomControl(".turn-launch"); }
    }),""" + layout)
    js = replace(js, '.meet-dialog[open],.screen-help[open]', '.meet-dialog[open],.screen-help[open],.turn-view[open]')
    return js, html
