"""Connect session-only memories to the shared room, audio and reset controls."""
import json


def install(js, html, lines, replace):
    old = "こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？"
    js = replace(js, f'ee="{old}"', "ee=" + json.dumps(lines["opening"], ensure_ascii=False))
    html = html.replace(old, lines["opening"])

    # Only the fixed part of a reply goes into the media player. A null excerpt
    # marks ordinary lines. An empty one is a memory reply without a quotation.
    js = replace(js, "const autoStageSmile =", """const [memoryExcerpt,setMemoryExcerpt]=(0,n.useState)(null);
const renderExcerpt=excerpt=>excerpt ? (0,r.jsx)("span",{className:"memory-excerpt",children:"「"+excerpt+"」"}) : null;
const autoStageSmile =""")
    js = replace(js, "((e,a,r=!1,aloud,quote=null)=>{setActiveQuote(quote);",
                 "((e,a,r=!1,aloud,quote=null,excerpt=null)=>{setMemoryExcerpt(excerpt);setActiveQuote(quote);")
    js = replace(js, "q(a.emotion,a.text,!0,meetVoice,a.quote)", "q(a.emotion,a.text,!0,meetVoice,a.quote,a.excerpt)")
    js = replace(js, 'role:"assistant",content:s,quote}', 'role:"assistant",content:s,quote,excerpt}')
    js = replace(js, '(0,r.jsx)("p",{children:e.content})',
                 '(0,r.jsxs)("p",{children:[renderExcerpt(e.excerpt),e.content]})')
    js = replace(js, '"aria-label":a,children:(0,r.jsxs)("span",{"aria-hidden":"true",children:[s,',
                 '"aria-label":memoryExcerpt?"「"+memoryExcerpt+"」 "+a:a,children:(0,r.jsxs)("span",{"aria-hidden":"true",children:[renderExcerpt(memoryExcerpt),s,')
    js = replace(js, 'if(!window.speechSynthesis){j("音声を再生できませんでした。字幕でお楽しみください。");return}',
                 'if(recordingOnly||!window.speechSynthesis){j("音声を再生できませんでした。字幕でお楽しみください。");return}')
    js = replace(js, "function changeMeetOpen(open) {", """function finishPersonalConversation() {
  stopRoomSpeech();
  speechClock.current=null;
  setMemoryExcerpt(null);
  autoStageSmile.current=false;
  H.current={};
  A(false);
  setActiveQuote(null);
  setEntryStarted(false);
  O([]);
  k("");
  j("");
  t("neutral");
  i(ee);
  l(ee);
  F(prior => prior + 1);
  requestAnimationFrame(() => {
    const room = roomNode.current;
    if (!room) return;
    if (room.classList.contains("room-focus")) {
      room.querySelector(".stage-expand")?.focus({preventScroll:true});
    } else {
      room.scrollIntoView({block:"start", behavior:"instant"});
      room.querySelector("#conversation-heading")?.focus({preventScroll:true});
    }
  });
}
function changeMeetOpen(open) {""")
    return js, html
