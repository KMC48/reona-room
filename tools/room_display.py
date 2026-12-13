"""Room presentation settings and the reversible meet-and-greet pause."""
from pathlib import Path


MEET_MODE_ENABLED = False
MEET_PLACEHOLDER = '<div class="meet-entry"><button type="button" class="meet-trigger" disabled="" aria-haspopup="dialog">特典会モード</button></div>'


def install(js, html, replace):
    html = html.replace('<small>れおな · CHARACTER ROOM</small>', '')
    js = replace(js, r',(0,r.jsx)("small",{children:"れおな \xb7 CHARACTER ROOM"})', '')
    html = html.replace('<div class="character-name"><span>れおな</span></div>', '')
    js = replace(js, '(0,r.jsx)("div",{className:"character-name",children:(0,r.jsx)("span",{children:"れおな"})}),', '')
    js, html = playback_indicator(js, html, replace)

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
}, [fullBody, N, visualOnly, displayMenu]);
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
    # Leave room above the dialogue for the portrait printed on the oversized tee.
    js = replace(js, 'Math.min(J/1100,(Z-40)/1120)',
                 'Math.min(J/1100,ee.fullBody?(Z-12)/portraitHeight:(Z-40)/(n.outfit==="tshirt" && Z>=340 ? 1600 : 1120))')
    js = replace(js, 'x:J/2-512*G,y:24}', 'x:J/2-512*G,y:ee.fullBody?6:24}')
    return stage_expression_menu(js, html, replace)


def stage_expression_menu(js, html, replace):
    # Keep one menu with the portrait, so that fullscreen and inline views use the same controls.
    start = js.index('N&&railVisible&&!visualOnly&&')
    end = js.index('N&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-interactions"', start)
    menu = js[start:end].removeprefix('N&&')
    js = js[:start] + js[end:]
    menu = replace(menu, 'ref:railNode,children:[', '''ref:railNode,onKeyDown:event=>{
      if(event.key==="Escape" && railOpen){
        event.stopPropagation();setRailOpen(false);railNode.current?.firstElementChild?.focus();
      }
    },children:[''')
    menu = replace(menu, 'selectExpression(t.id);setRailOpen(false)',
                   'selectExpression(t.id);closeExpressionMenu()')
    menu = replace(menu, 'children:I.map(t=>', 'children:[...I.map(t=>')
    menu = replace(menu, '},t.id))})', '''},t.id)),
      (0,r.jsx)("button",{type:"button",className:"expression-autoplay","aria-pressed":R,
      onClick:()=>{A(value=>!value);closeExpressionMenu()},children:R?"再生を止める":"おまかせ再生"})]})''')
    stage_bottom = '(0,r.jsxs)("div",{className:"stage-bottom"'
    js = replace(js, stage_bottom, menu + stage_bottom)
    js = replace(js, 'const railNode = (0,n.useRef)(null);', '''const railNode = (0,n.useRef)(null);
    function closeExpressionMenu() {
      setRailOpen(false);
      railNode.current?.firstElementChild?.focus({preventScroll:true});
    }''')
    js = replace(js, '拡大時の表情ボタンを表示', '表情ボタンを表示')
    js = replace(js, ',(0,r.jsx)("span",{className:"emotion-tag",children:et.label})', '')
    html = html.replace('<span class="emotion-tag">いつもの</span>', '')
    trigger = ('<div class="focus-expressions"><button type="button" class="focus-expression-toggle" '
               'aria-expanded="false" aria-controls="focus-expression-list">表情 · いつもの</button></div>')
    if trigger not in html:
        html = replace(html, '<div class="stage-bottom">', trigger + '<div class="stage-bottom">')
    return js, html


def playback_indicator(js, html, replace):
    # The bubble also types silent captions. Only actual media/speech events light its meter.
    html = html.replace('<span class="waveform" aria-hidden="true">' + '<i></i>' * 5 + '</span>', '')
    js = replace(js, 'const [meetOpen, setMeetOpen]', '''const [messagePlaying, setMessagePlaying] = (0,n.useState)(false);
const [meetOpen, setMeetOpen]''')
    js = replace(js, '(0,r.jsxs)("span",{className:"waveform"', 'messagePlaying&&(0,r.jsxs)("span",{className:"waveform"')
    js = replace(js, 'speechClock.current=clock;stopReonaAudio(voiceMedia);', '''clock.setPlaying = value => {
  if (z.current === a) setMessagePlaying(value);
};
clock.setPlaying(false);
speechClock.current=clock;stopReonaAudio(voiceMedia);''')
    js = replace(js, 'player.onwaiting = player.onstalled = null;', 'player.onwaiting = player.onstalled = player.onpause = null;')
    js = replace(js, 'player.onplaying = () => { if (live) clearTimeout(timeout); };', '''player.onplaying = () => {
    if (!live) return;
    clearTimeout(timeout);
    clock.setPlaying(true);
  };
  player.onpause = () => clock.setPlaying(false);''')
    js = replace(js, 'player.onwaiting = player.onstalled = guard;', '''player.onwaiting = () => { clock.setPlaying(false); guard(); };
  player.onstalled = guard;''')
    js = replace(js, 'const systemVoice=()=>{\nif(z.current!==a)return;', 'const systemVoice=()=>{\nif(z.current!==a)return;\nclock.setPlaying(false);')
    js = replace(js, 'clock.native=true;clock.started=', 'clock.setPlaying(true);clock.native=true;clock.started=')
    js = replace(js, '},i.onend=r,i.onerror=', '},i.onpause=()=>clock.setPlaying(false),i.onresume=()=>clock.setPlaying(true),i.onend=r,i.onerror=')
    js = replace(js, 'let r=()=>{z.current===a&&c(!1)};', 'let r=()=>{clock.setPlaying(false);z.current===a&&c(!1)};')
    js = replace(js, 'const stopRoomSpeech = (0,n.useCallback)(() => {', 'const stopRoomSpeech = (0,n.useCallback)(() => {\n  setMessagePlaying(false);')
    return js, html
