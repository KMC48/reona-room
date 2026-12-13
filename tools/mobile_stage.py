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
          mobileStage?(0,r.jsxs)("div",{className:"mobile-appearance",children:[
            panelClose("見た目を閉じる",closeMenu),outfitPicker,hairPicker
          ]}):panelHeading("背景選択",closeMenu),''')
    js = replace(js, '(0,r.jsx)("div", {className:"room-scene-grid", children:',
                 '''(0,r.jsxs)("div", {className:"scene-strip", children:[
    mobileStage&&sceneStep(-1,roomScene,chooseRoomScene),
    (0,r.jsx)("div", {className:"room-scene-grid", children:''')
    js = replace(js, '    ]}, id))\n  })\n]})', '''    ]}, id))
    }),
    mobileStage&&sceneStep(1,roomScene,chooseRoomScene)
  ]})
]})''')
    js = replace(js, 'children:"キャラクターのみ表示"',
                 '"aria-label":"キャラクターのみ表示",children:mobileStage?"キャラのみ":"キャラクターのみ表示"')
    js = replace(js, '(0,r.jsx)("legend", {children:"背景"})',
                 '''(0,r.jsxs)("legend", {children:["背景",mobileStage&&(0,r.jsx)("span",{
                   className:"scene-position","aria-hidden":true,
                   children:(roomBackgroundOptions.findIndex(([key])=>key===roomScene)+1)+" / "+roomBackgroundOptions.length
                 })]})''')
    voice = '(0,r.jsxs)("button",{\n  type:"button",className:"stage-screen stage-voice"'
    js = replace(js, voice, 'mobileStage&&expressionMenu,' + voice)

    anchor = 'return(0,r.jsxs)("main",{ref:roomNode'
    js = replace(js, anchor, '''
const mobileStage = useMobileStage();
const [captionHidden, setCaptionHidden] = (0,n.useState)(false);
function changeCaption(hidden) {
  setCaptionHidden(hidden);
  focusRoomControl(hidden ? ".caption-restore" : ".caption-close");
}
(0,n.useLayoutEffect)(() => {
  if (mobileStage && displayMenu) return watchSceneSelection(roomNode.current);
}, [mobileStage, displayMenu, roomScene, N]);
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
    js = replace(js, '"aria-label":"表情の選択",children:[...I.map',
                 '"aria-label":"表情の選択",children:[panelHeading("表情",closeExpressionMenu),...I.map')
    js = replace(js, 'className:"focus-memory-list",role:"group","aria-label":"特典会でもらった言葉",children:[',
                 '''className:"focus-memory-list",role:"group","aria-label":"特典会でもらった言葉",children:[
                   panelHeading("特典会でもらった言葉",()=>{
                     setMemoryOpen(false);focusRoomControl(".focus-memory-toggle");
                   }),''')
    # Leave the caption mounted so that hiding it never restarts a line or changes the
    # initial layout. A new conversation turn or archival message always shows its reply.
    js = replace(js, 'className:"dialogue-bubble "+',
                 '"data-caption-hidden":captionHidden||undefined,className:"dialogue-bubble "+')
    anchor = '(0,r.jsxs)("div",{className:"dialogue-meta"'
    js = replace(js, anchor, 'C&&panelClose("メッセージを隠す",()=>changeCaption(true),"caption-close"),' + anchor)
    js = replace(js, '!mobileStage&&expressionMenu,',
                 'captionHidden&&!visualOnly&&restoreCaption(()=>changeCaption(false)),!mobileStage&&expressionMenu,')
    js = replace(js, 'if(!(e=e.trim().slice(0,600)))return;A(!1);',
                 'if(!(e=e.trim().slice(0,600)))return;setCaptionHidden(false);A(!1);')
    js = replace(js, 'function finishPersonalConversation() {',
                 'function finishPersonalConversation() {setCaptionHidden(false);')
    return js, html
