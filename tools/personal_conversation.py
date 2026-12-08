"""Connect session-only memories to the shared room, audio and reset controls."""
import json


def install(js, html, lines, replace):
    old = "こんにちは。少し、ひと息ついていかない？　今日はどんな一日だった？"
    js = replace(js, f'ee="{old}"', "ee=" + json.dumps(lines["opening"], ensure_ascii=False))
    html = html.replace(old, lines["opening"])

    # Private excerpts can be read aloud only by an on-device Japanese voice.
    # This also applies when the visitor switches sound back on during a reply.
    js = replace(js, "const autoStageSmile =", "const personalCaption=(0,n.useRef)(false);\nconst autoStageSmile =")
    js = replace(js, "((e,a,r=!1,aloud,quote=null)=>{setActiveQuote(quote);",
                 "((e,a,r=!1,aloud,quote=null,personal=false)=>{personalCaption.current=personal;setActiveQuote(quote);")
    js = replace(js, "q(a.emotion,a.text,!0,meetVoice,a.quote)", "q(a.emotion,a.text,!0,meetVoice,a.quote,a.personal)")
    js = replace(js, 'getVoices().filter(e=>e.lang.startsWith("ja"))',
                 'getVoices().filter(e=>e.lang.startsWith("ja") && (!personalCaption.current || e.localService))')
    js = replace(js, 'if(!n.length)return void j("日本語音声が見つからないため、字幕でお楽しみください。")',
                 'if(!n.length)return void j(personalCaption.current ? "この端末では、思い出を含む返事は字幕で表示します。" : "日本語音声が見つからないため、字幕でお楽しみください。")')
    js = replace(js, "function changeMeetOpen(open) {", """function finishPersonalConversation() {
  stopRoomSpeech();
  speechClock.current=null;
  personalCaption.current=false;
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
