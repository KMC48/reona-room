"""Group phone controls and offer a home-screen route if native fullscreen is blocked."""
from pathlib import Path

from room_target import PREFIX


def install(js, html, replace):
    if 'rel="manifest"' not in html:
        html = replace(html, '</head>',
                       f'<link rel="manifest" href="{PREFIX}manifest.webmanifest"/>'
                       '<meta name="mobile-web-app-capable" content="yes"/>'
                       '<meta name="apple-mobile-web-app-capable" content="yes"/></head>')

    helpers = (Path(__file__).resolve().parents[1] / "room/mobile-stage.js").read_text("utf8")
    js = replace(js, "function AppearancePicker(", helpers + "\nfunction AppearancePicker(")
    # Keep one instance of each control. On desktop the original toolbar is unchanged.
    outfit = ('(0,r.jsx)(AppearancePicker,{kind:"outfit",caption:"衣装",'
              'value:C??"uniform",onSelect:P,choices:outfitLabels})')
    hair = ('(0,r.jsx)(AppearancePicker,{kind:"hair",caption:"髪型",'
            'value:hairStyle,onSelect:setHairStyle,choices:hairLabels})')
    start = js.index('railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-expressions"')
    end = js.index(',(0,r.jsxs)("div",{className:"stage-bottom"', start)
    expressions = js[start:end]
    js = js[:start] + '!mobileStage&&expressionMenu' + js[end:]
    expressions = replace(expressions, 'children:"表情 · "+(et?.label??"いつもの")',
                          '"aria-label":"表情 · "+(et?.label??"いつもの"),'
                          'children:mobileStage?"表情":"表情 · "+(et?.label??"いつもの")')
    js = replace(js, outfit, '!mobileStage&&outfitPicker')
    js = replace(js, hair, '!mobileStage&&hairPicker')
    js = replace(js, 'children:"背景選択"',
                 'children:mobileStage?"見た目":"背景選択",'
                 'title:mobileStage?"衣装・髪型・背景":undefined')
    anchor = 'id:"room-display-options",children:['
    js = replace(js, anchor, anchor + '''
          mobileStage&&(0,r.jsxs)("div",{className:"mobile-appearance",children:[outfitPicker,hairPicker]}),''')
    voice = '(0,r.jsxs)("button",{\n  type:"button",className:"stage-screen stage-voice"'
    js = replace(js, voice, 'mobileStage&&expressionMenu,' + voice)

    anchor = 'return(0,r.jsxs)("main",{ref:roomNode'
    js = replace(js, anchor, '''
const mobileStage = useMobileStage();
const screenHelp = (0,n.useRef)(null);
const standalone = N && mobileStage && (navigator.standalone || window.matchMedia("(display-mode: standalone)").matches);
const needsHelp = N && mobileStage && !nativeScreen && !allowsFullscreen(roomNode.current);
(0,n.useEffect)(() => {
  if (screenMessage && mobileStage && N && !nativeScreen && screenHelp.current) {
    if (!screenHelp.current.open) screenHelp.current.showModal();
    setScreenMessage("");
  }
}, [screenMessage, mobileStage, N, nativeScreen]);
''' + f'const outfitPicker={outfit}, hairPicker={hair};\nconst expressionMenu={expressions};\n' + anchor)

    js = replace(js, 'room.querySelector(".meet-dialog[open]")',
                 'room.querySelector(".meet-dialog[open],.screen-help[open]")')
    full = 'N&&(0,r.jsxs)("button",{\n          type:"button",className:"stage-screen"'
    js = replace(js, full, 'N&&mobileStage&&(0,r.jsx)(ScreenHelp,{dialogRef:screenHelp}),'
                 '!(needsHelp&&standalone)&&' + full)
    js = replace(js, '"aria-label":nativeScreen?"全画面表示を終了":"全画面表示にする"',
                 '"aria-label":needsHelp?"全画面表示の方法":nativeScreen?"全画面表示を終了":"全画面表示にする"')
    js = replace(js, 'onClick:()=>changeNativeScreen(),children:[',
                 'onClick:()=>needsHelp?screenHelp.current.showModal():changeNativeScreen(),children:[')
    js = replace(js, 'N&&screenMessage&&', 'N&&(!mobileStage||nativeScreen)&&screenMessage&&')
    js = replace(js, 'renderExcerpt(memoryExcerpt),s,',
                 'renderExcerpt(memoryExcerpt),mobileStage?phoneText(s):s,')
    return js, html
