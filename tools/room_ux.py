"""Phone-friendly expanded view and a page-scrolling chat log (2026-12-06 review)."""


def room_ux(js, sub_once):
    for before, after in (
        # Expanded view: the expression list is folded behind one button and closes after a choice.
        ("const [railVisible, setRailVisible] = (0,n.useState)(true);",
         "const [railVisible, setRailVisible] = (0,n.useState)(true);\n"
         "const [railOpen, setRailOpen] = (0,n.useState)(false);\n"
         "const [typing, setTyping] = (0,n.useState)(false);\n"
         "const railNode = (0,n.useRef)(null);\n"
         "(0,n.useEffect)(() => {\n"
         "  if (!railOpen) return;\n"
         "  const close = event => { railNode.current?.contains(event.target) || setRailOpen(false); };\n"
         "  document.addEventListener(\"pointerdown\", close);\n"
         "  return () => document.removeEventListener(\"pointerdown\", close);\n"
         "}, [railOpen]);"),
        ('N&&railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-controls",role:"group","aria-label":"表情の選択",children:['
         'I.slice(1).map(t=>(0,r.jsx)("button",{"aria-pressed":e===t.id,onClick:()=>{A(!1),q(t.id)},children:t.label},t.id)),'
         '(0,r.jsx)("button",{"aria-label":"通常の表情",title:"通常の表情","aria-pressed":e==="neutral",onClick:()=>{A(!1),q("neutral")},children:(0,r.jsx)(w.A,{size:18})})]})',
         'N&&railVisible&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-expressions",ref:railNode,children:['
         '(0,r.jsx)("button",{type:"button",className:"focus-expression-toggle","aria-expanded":railOpen,'
         '"aria-controls":"focus-expression-list",onClick:()=>setRailOpen(open=>!open),children:"表情 · "+(et?.label??"いつもの")}),'
         'railOpen&&(0,r.jsx)("div",{id:"focus-expression-list",className:"focus-controls",role:"group","aria-label":"表情の選択",'
         'children:I.map(t=>(0,r.jsx)("button",{type:"button","aria-pressed":e===t.id,'
         'onClick:()=>{A(!1),q(t.id),setRailOpen(!1)},children:t.label},t.id))})]})'),
        # While typing in the expanded view, mark the room so the menu hides and the field stays in sight.
        ('className:"room "+(N||visualOnly?"room-focus":"")',
         'className:"room "+(N||visualOnly?"room-focus":"")+(N&&typing?" room-typing":"")'),
        ('className:expanded?"chat-form focus-chat-form":"chat-form",onSubmit:e=>{e.preventDefault(),W()},',
         'className:expanded?"chat-form focus-chat-form":"chat-form",'
         'onFocus:expanded?()=>{setTyping(!0),setRailOpen(!1)}:undefined,'
         'onBlur:expanded?event=>{event.currentTarget.contains(event.relatedTarget)||setTyping(!1)}:undefined,'
         'onSubmit:e=>{e.preventDefault(),W();'
         # On a touch screen, close the keyboard after sending so her face and reply come into view.
         'expanded&&matchMedia("(pointer: coarse)").matches&&e.currentTarget.querySelector("input")?.blur()},'),
        # Keep the field focused while the send button is tapped, so the layout does not move under the finger.
        ('className:"send-button","aria-label":"メッセージを送る",',
         'className:"send-button","aria-label":"メッセージを送る",onMouseDown:expanded?event=>event.preventDefault():undefined,'),
        # Collection buttons are not the visitor's words: keep them out of the log and keep any draft.
        ('function W(e=L,meetVoice){let t;if(!(e=e.trim().slice(0,600)))return;A(!1);if(meetVoice===undefined)k("");'
         'O(t=>[...t.slice(-14),{role:"user",content:e}]);',
         'function W(e=L,meetVoice,fromMenu=false){let t;if(!(e=e.trim().slice(0,600)))return;A(!1);if(meetVoice===undefined&&!fromMenu)k("");'
         'fromMenu||O(t=>[...t.slice(-14),{role:"user",content:e}]);'),
        # Opening the meet-and-greet from a scrolled page brings her face into view above the dialog.
        ("function changeMeetOpen(open) {\n  setMeetOpen(open);\n  if (open) {",
         "function changeMeetOpen(open) {\n  setMeetOpen(open);\n  if (open) {\n"
         "    if (!N) roomNode.current?.querySelector(\".stage\")?.scrollIntoView({block:\"start\","
         "behavior:matchMedia(\"(prefers-reduced-motion: reduce)\").matches?\"auto\":\"smooth\"});"),
        # The log scrolls with the page: show every kept message and bring the input into view.
        ('U.slice(-6).map(', 'U.map('),
        ('X.current?.scrollIntoView({block:"nearest",behavior:"smooth"})',
         '(X.current?.closest(".conversation-section")?.querySelector(".chat-form")??X.current)'
         '?.scrollIntoView({block:"nearest",behavior:"smooth"})'),
    ):
        js = sub_once(js, before, after)
    return js
