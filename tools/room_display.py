"""Room presentation settings and the reversible meet-and-greet pause."""
from pathlib import Path


MEET_MODE_ENABLED = False
MEET_PLACEHOLDER = '<div class="meet-entry"><button type="button" class="meet-trigger" disabled="" aria-haspopup="dialog">特典会モード</button></div>'


def install(js, html, replace):
    html = html.replace('<small>れおな · CHARACTER ROOM</small>', '')
    js = replace(js, r',(0,r.jsx)("small",{children:"れおな \xb7 CHARACTER ROOM"})', '')

    if MEET_MODE_ENABLED:
        if MEET_PLACEHOLDER not in html:
            html = replace(html, '</aside>', MEET_PLACEHOLDER + '</aside>')
    else:
        html = html.replace(MEET_PLACEHOLDER, '')
        start = js.index(',!N&&!visualOnly&&(0,r.jsx)("div",{className:"meet-entry"')
        end = js.index(']})]}),N&&railVisible', start)
        js = js[:start] + js[end:]
        js = replace(js, 'children:[C&&renderMeet(),renderFocusMemories()', 'children:[renderFocusMemories()')

    framing = (Path(__file__).resolve().parents[1] / 'room/full-body.js').read_text('utf8')
    js = replace(js, 'const portraitHeight=3302;', 'const portraitHeight=3302;\n' + framing)
    js = replace(js, 'const [roomScene, setRoomScene]', '''const [fullBody, setFullBody] = (0,n.useState)(false);
(0,n.useLayoutEffect)(() => {
  if (fullBody) return fitFullBodyWindow(roomNode.current.querySelector(".stage"));
}, [fullBody, N, visualOnly]);
const [roomScene, setRoomScene]''')
    js = replace(js, 'className:"stage","data-lighting"', 'className:"stage","data-full-body":fullBody||undefined,"data-lighting"')
    anchor = '(0,r.jsxs)("fieldset", {className:"room-scene-picker"'
    js = replace(js, anchor, '''(0,r.jsxs)("label",{children:[
  (0,r.jsx)("input",{type:"checkbox",checked:fullBody,onChange:event=>{
    setFullBody(event.target.checked);closeMenu();
  }}),"全身を表示"]}),
''' + anchor)
    js = replace(js, 'photoLean:activeQuote?.lean??0,speechClock', 'photoLean:activeQuote?.lean??0,fullBody,speechClock')
    js = replace(js, 'photoLean=0,speechClock:clock', 'photoLean=0,fullBody,speechClock:clock')
    js = replace(js, 'reactionId:i,photoLean,clock};', 'reactionId:i,photoLean,clock,fullBody};')
    js = replace(js, 'function Q(t){var s,k,C,P,U,O,D,X;', 'let previousFullBody;function Q(t){var s,k,C,P,U,O,D,X;')
    js = replace(js, 'if(et&&!V&&!eh&&', 'if(previousFullBody!==ee.fullBody){V=true;previousFullBody=ee.fullBody;}if(et&&!V&&!eh&&')
    js = replace(js, 'Math.min(J/1100,(Z-40)/1120)', 'Math.min(J/1100,ee.fullBody?(Z-12)/portraitHeight:(Z-40)/1120)')
    js = replace(js, 'x:J/2-512*G,y:24}', 'x:J/2-512*G,y:ee.fullBody?6:24}')
    return js, html
