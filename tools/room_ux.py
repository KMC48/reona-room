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
        # Opening the meet-and-greet from a scrolled page brings her face into view above the dialog.
        ("function changeMeetOpen(open) {\n  setMeetOpen(open);\n  if (open) {",
         "function changeMeetOpen(open) {\n  setMeetOpen(open);\n  if (open) {\n"
         "    if (!N) roomNode.current?.querySelector(\".stage\")?.scrollIntoView({block:\"start\","
         "behavior:matchMedia(\"(prefers-reduced-motion: reduce)\").matches?\"auto\":\"smooth\"});"),
        # The log keeps scrolling inside its box (decided 2026-12-06), but shows every kept message
        # (the latest 15) so visitors can scroll back further than 6.
        ('U.slice(-6).map(', 'U.map('),
        # Expanded view: the video and cheki messages sit behind one button beside the ticket.
        ("const renderChatForm=",
         "const [memoryOpen,setMemoryOpen]=(0,n.useState)(false);\n"
         "const memoryNode=(0,n.useRef)(null);\n"
         "(0,n.useEffect)(()=>{\n"
         "  if(!memoryOpen)return;\n"
         "  const close=event=>{memoryNode.current?.contains(event.target)||setMemoryOpen(false);};\n"
         "  document.addEventListener(\"pointerdown\",close);\n"
         "  return()=>document.removeEventListener(\"pointerdown\",close);\n"
         "},[memoryOpen]);\n"
         "(0,n.useEffect)(()=>{N||setMemoryOpen(false);},[N]);\n"
         "function renderFocusMemories(){\n"
         "  const choose=(text,label)=>{setMemoryOpen(false);W(text,undefined,label);};\n"
         "  return (0,r.jsxs)(\"div\",{className:\"focus-memories\",ref:memoryNode,"
         "onKeyDown:event=>{if(event.key===\"Escape\"&&memoryOpen){event.stopPropagation();setMemoryOpen(false);"
         "memoryNode.current?.querySelector(\".focus-memory-toggle\")?.focus();}},children:["
         "(0,r.jsxs)(\"button\",{type:\"button\",className:\"focus-memory-toggle\",\"aria-label\":\"特典会でもらった言葉\","
         "title:\"特典会でもらった言葉\",\"aria-expanded\":memoryOpen,\"aria-controls\":\"focus-memory-list\","
         "onClick:()=>{setMemoryOpen(open=>!open);setRailOpen(false);},children:["
         "(0,r.jsx)(\"i\",{className:\"memory-icon video\",\"aria-hidden\":true}),"
         "(0,r.jsx)(\"span\",{children:\"もらった言葉\"})]}),"
         "memoryOpen&&(0,r.jsxs)(\"div\",{id:\"focus-memory-list\",className:\"focus-memory-list\",role:\"group\","
         "\"aria-label\":\"特典会でもらった言葉\",children:["
         "[[\"video\",\"動画メッセージ\"],[\"cheki\",\"チェキメッセージ\"]].map(([icon,label])=>"
         "(0,r.jsxs)(\"button\",{type:\"button\",onClick:()=>choose(label,false),children:["
         "(0,r.jsx)(\"i\",{className:\"memory-icon \"+icon,\"aria-hidden\":true}),label]},icon)),"
         "(0,r.jsxs)(\"label\",{className:\"cheki-picker\",children:[(0,r.jsx)(\"span\",{children:\"チェキを日付で選ぶ\"}),"
         "(0,r.jsxs)(\"select\",{\"aria-label\":\"チェキを日付で選ぶ\",value:\"\",onChange:event=>{"
         "const choice=event.currentTarget.selectedOptions[0];choice.value&&choose(\"チェキ \"+choice.value,\"チェキ · \"+choice.label);},"
         "children:[(0,r.jsx)(\"option\",{value:\"\",children:\"選んでください\"}),"
         "...chekiByDate.map(card=>(0,r.jsx)(\"option\",{value:card.source,children:card.dateLabel+\"　\"+card.scene},card.source))]})]})]})]});\n"
         "}\n"
         "const renderChatForm="),
        ('children:[C&&renderMeet(),renderChatForm(true),',
         'children:[C&&renderMeet(),renderFocusMemories(),renderChatForm(true),'),
        # Opening the expression list closes the memories menu.
        ('onClick:()=>setRailOpen(open=>!open),children:"表情 · "',
         'onClick:()=>{setRailOpen(open=>!open);setMemoryOpen(false);},children:"表情 · "'),
    ):
        js = sub_once(js, before, after)
    return js
