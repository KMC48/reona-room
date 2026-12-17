"""Rebuild the static export from its shipped baseline and the room's editable data."""
from hashlib import sha256
from html import escape
from base64 import b64encode
from datetime import date
import json
from pathlib import Path
import re
from memory_layout import COLLECTIONS, apply_memory_layout
from photo_pose import photo_pose
from support_dialogue import install as install_support_dialogue
from personal_conversation import install as install_personal_conversation
from conversation_entry import install as install_conversation_entry
from room_ux import room_ux
from smile_render import install as install_smile_render
from smile_controls import install as install_smile_controls
from room_display import install as install_room_display
from mobile_stage import install as install_mobile_stage
from turntable import install as install_turntable
from performance import install as install_performance
from room_target import PREFIX, ROOM, SITE, brand

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "room"
CHUNKS = ROOT / "_next/static/chunks/app"
STYLES = ROOT / "_next/static/css"
BASE_PAGE = "page-85ca1bae30425368.js"
BASE_STYLE = "c5594f4971dbb2e1.css"
COMPACT = {"ensure_ascii": False, "separators": (",", ":")}
VIDEO_LABEL, CHEKI_LABEL = (label for _, label in COLLECTIONS)
HAIR_LABELS = {"long": "ロング", "short": "ショート", "twintails": "ツインテール"}
# Long hair is part of the full-body painting. The ties sit above the bob crop.
HAIR_CROPS = {"short": (205, 288), "twintails": (205, 144)}


def sub_once(text, before, after):
    if text.count(before) != 1:
        raise ValueError(f"Unexpected export structure near {before[:65]!r}")
    return text.replace(before, after, 1)


def fingerprint(data):
    return sha256(data).hexdigest()[:16]


def picker_html(kind, caption, choices, selected):
    options = ''.join(
        f'<option value="{key}"' + (' selected=""' if key == selected else '') + f'>{escape(label)}</option>'
        for key, label in choices.items()
    )
    return (f'<label class="appearance-picker {kind}-picker"><span id="{kind}-caption">{caption}</span>'
            f'<select aria-labelledby="{kind}-caption">{options}</select></label>')


def wardrobe(script, html):
    outfits = json.loads((DATA / "outfits.json").read_bytes())
    catalogue, rigs = {}, {}
    for key, item in outfits.items():
        variants = {style: {"left": left, "top": top} for style, (left, top) in HAIR_CROPS.items()}
        catalogue[key] = {"label": item["label"], "hair": variants}
        if item["rig"] == "stage":
            catalogue[key]["stage"] = True
        rigs[key] = {"base": item["rig"], **item.get("motion", {})}
        paintings = {"portrait": f"{key}.webp", "wave": f"{key}-wave.webp",
                     "shy": f"{key}-shy.webp", "stageSmile": f"{key}-stage-smile.webp"}
        for pose, filename in paintings.items():
            file = f"wardrobe/{filename}"
            catalogue[key][pose] = PREFIX + file + "?v=" + fingerprint((ROOT / file).read_bytes())[:10]
            for style, variant in variants.items():
                patch = f"wardrobe/{style}/{filename}"
                variant[pose] = PREFIX + patch + "?v=" + fingerprint((ROOT / patch).read_bytes())[:10]
    labels = {key: item["label"] for key, item in outfits.items()}
    picker = picker_html("outfit", "衣装", labels, "uniform")
    html, count = re.subn(r'<fieldset class="outfit-switch">.*?</fieldset>|<label class="appearance-picker outfit-picker">.*?</label>',
                          lambda _: picker, html, count=1)
    assert count == 1
    start = script.index("let V={uniform:")
    end = script.index(f',Y="{ROOM}.outfit"', start)
    profiles = "const outfitRig=Object.fromEntries(Object.entries(" + json.dumps(rigs, **COMPACT) + ").map(([key,{base,...overrides}])=>[key,Object.keys(overrides).length?{...F[base],...overrides}:F[base]]));"
    script = script[:start] + profiles + "let V=" + json.dumps(catalogue, **COMPACT) + script[end:]
    start = script.index('async function W(e){')
    end = script.index('const roomBackgroundOptions', start)
    atlas = "wardrobe/faces.webp"
    face_url = PREFIX + atlas + "?v=" + fingerprint((ROOT / atlas).read_bytes())[:10]
    # The HTML preloads the starting outfit before the client-side renderer mounts.
    for url in (catalogue["uniform"]["portrait"], catalogue["uniform"]["wave"], face_url):
        html = re.sub(re.escape(url.split("?")[0]) + r"\?v=[a-f0-9]+", lambda _: url, html)
    loader = (DATA / "outfit-poses.js").read_text("utf8")
    script = script[:start] + loader.replace("FACE_ATLAS", json.dumps(face_url)) + script[end:]
    script = sub_once(script, 'es=ea?n.wave:n.portrait', 'es=bodyForEmotion(n,ee.emotion)')
    script = sub_once(script, '"stage"===localStorage.getItem(Y)&&(e="stage")', 'const saved=localStorage.getItem(Y);if(Object.hasOwn(V,saved))e=saved')
    script = sub_once(script, 'ea?F[n.outfit]:null', 'ea?outfitRig[n.outfit]:null')
    script = sub_once(script, 'if (outfit !== "stage") return null;', 'if (!V[outfit]?.stage) return null;')
    script = sub_once(script, '(!o || C!=="stage")', '(!o || !V[C]?.stage)')
    script = sub_once(script, 'arm===F.uniform?[.52,9.5]:[.26,4.8]', 'arm.registration??(arm===F.uniform?[.52,9.5]:[.26,4.8])')
    script = sub_once(script, 'function makeWaveLayer(', (DATA / "maid-wave.js").read_text("utf8") + '\nfunction makeWaveLayer(')
    script = sub_once(script, 'setTransform(1,slope,0,1,0,offset-slope*(820-x))',
                      'setTransform(...(arm.ruffleTransform ?? [1,slope,0,1,0,offset-slope*(820-x)]))')
    script = sub_once(script, 'const edge=arm.edge;', 'const sleeve=arm.ruffleTransform && maidSleeveSampler(original, back.data);\n  const edge=arm.edge;')
    script = sub_once(script, 'hand.data[i+3]=Math.round(original[i+3]*inside);',
                      '''if (sleeve) {
        splitMaidRufflePixel(hand.data, back.data, i, col - cut, sleeve);
        continue;
      }
      hand.data[i+3]=Math.round(original[i+3]*inside);''')
    start = script.index('(0,r.jsxs)("fieldset",{className:"outfit-switch"')
    end = script.index('C&&(0,r.jsxs)("div",{className:"room-display-menu"', start)
    script = script[:start] + ('(0,r.jsx)(AppearancePicker,{kind:"outfit",caption:"衣装",'
                              'value:C??"uniform",onSelect:P,choices:outfitLabels}),') + script[end:]
    component = (DATA / "appearance-picker.js").read_text("utf8")
    script = sub_once(script, 'function bodyForEmotion(', component + '\nconst outfitLabels=' +
                      json.dumps(labels, **COMPACT) + ';\nfunction bodyForEmotion(')
    return script, html


def hairstyle_switch(script, html):
    control = picker_html("hair", "髪型", HAIR_LABELS, "long")
    script = sub_once(script, 'const outfitLabels=', 'const hairLabels=' +
                      json.dumps(HAIR_LABELS, **COMPACT) + ';\nconst outfitLabels=')
    html = re.sub(r'<select class="hair-switch"[^>]*>.*?</select>|<label class="appearance-picker hair-picker">.*?</label>',
                  '', html, count=1)
    html = sub_once(html, '<div class="stage-caption"', control + '<div class="stage-caption"')
    anchor = '(0,r.jsxs)("div",{className:"stage-caption"'
    script = sub_once(script, anchor, '(0,r.jsx)(AppearancePicker,{kind:"hair",caption:"髪型",'
                      'value:hairStyle,onSelect:setHairStyle,choices:hairLabels}),' + anchor)
    script = sub_once(script, '[C,P]=(0,n.useState)(null),',
                      '[C,P]=(0,n.useState)(null),[hairStyle,setHairStyle]=(0,n.useState)("long"),')
    script = sub_once(script, 'const saved=localStorage.getItem(Y);',
                      f'const savedHair=localStorage.getItem("{ROOM}.hair");'
                      'if(Object.hasOwn(hairLabels,savedHair))setHairStyle(savedHair);const saved=localStorage.getItem(Y);')
    script = sub_once(script, 'e=>{setReadyOutfit(e);try{localStorage.setItem(Y,e)}',
                      '(e,hair)=>{setReadyOutfit(e);try{localStorage.setItem(Y,e);'
                      f'localStorage.setItem("{ROOM}.hair",hair)}}')
    script = sub_once(script, 'K,{outfit:C,emotion:e', 'K,{outfit:C,hairStyle,emotion:e')
    script = sub_once(script, 'function K({outfit:e,emotion:t', 'function K({outfit:e,hairStyle,emotion:t')
    script = sub_once(script, 'W(e).then(a=>', 'W(e,hairStyle).then(a=>')
    # Keep the elastics fixed to the head, easing into the motion at the ends.
    script = sub_once(script, 'hair:1.9*Math.sin', 'hairStyle:n.hairStyle,hair:1.9*Math.sin')
    script = sub_once(script, '*H(505,930,t)*(1-H(1010,1135,t))',
                      '*(a.hairStyle==="short" ? .5*H(330,475,t)*(1-H(490,555,t)) : '
                      'a.hairStyle==="twintails" ? 1.45*H(310,890,t)*(1-H(995,1100,t)) : '
                      'H(505,930,t)*(1-H(1010,1135,t)))')
    script = sub_once(script, 'u(e),s(e)', 'u({outfit:e,hairStyle}),s(e,hairStyle)')
    script = sub_once(script, '[e,p,s]);let f=!m&&(!h||h!==e),v=h?`${V[h].label}のれおな',
                      '[e,hairStyle,p,s]);let f=!m&&(!h||h.outfit!==e||h.hairStyle!==hairStyle),'
                      'v=h?`${hairLabels[h.hairStyle]}${h.hairStyle==="twintails"?"":"ヘア"}、${V[h.outfit].label}のれおな')
    return script, html


def venue_backgrounds(js):
    framing = (DATA / "budokan-framing.js").read_text("utf8")
    framing += "\n" + (DATA / "christmas-framing.js").read_text("utf8")
    framing += "\n" + (DATA / "yakatabune-framing.js").read_text("utf8")
    framing += "\n" + (DATA / "kyoka-framing.js").read_text("utf8")
    framing += "\n" + (DATA / "tdc-framing.js").read_text("utf8")
    framing += "\n" + (DATA / "birthday-framing.js").read_text("utf8")
    framing += "\n" + (DATA / "music-club-framing.js").read_text("utf8")
    js = sub_once(js, 'const roomBackgroundOptions =', framing + '\nconst roomBackgroundOptions =')
    js = sub_once(js, '["default", "標準"],',
                  '["default", "標準"], ["tower-records", "タワレコ"], ["tif", "TIF"], '
                  '["budokan", "武道館"], ["christmas-live", "クリスマスライブ"], '
                  '["yakatabune", "屋形船"], ["kyoka", "強化計画"], ["tdc-hall", "TDCホール"], '
                  '["last-birthday-2022", "ラスト生誕祭2022"], ["birthday-live-2025", "バースデーライブ2025"], '
                  '["music-club", "けいおんの部室風"],')
    js = sub_once(js, 'children:"背景設定"', 'children:"背景選択"')
    js = sub_once(js, 'function chooseRoomScene(id)', '''const [towerLight, setTowerLight] = (0,n.useState)("blue");
(0,n.useLayoutEffect)(() => {
  if (roomScene === "budokan") return frameBudokan(roomNode.current.querySelector(".stage"));
  if (roomScene === "christmas-live") return frameChristmasLive(roomNode.current.querySelector(".stage"));
  if (roomScene === "yakatabune") return frameYakatabune(roomNode.current.querySelector(".stage"));
  if (roomScene === "kyoka") return frameKyoka(roomNode.current.querySelector(".stage"));
  if (roomScene === "tdc-hall") return frameTdc(roomNode.current.querySelector(".stage"));
  if (roomScene === "last-birthday-2022") return frameLastBirthday(roomNode.current.querySelector(".stage"));
  if (roomScene === "music-club") return frameMusicClub(roomNode.current.querySelector(".stage"));
}, [roomScene, N, visualOnly, C]);

function chooseRoomScene(id)''')
    js = sub_once(js, '"data-room-scene":roomScene===', '"data-lighting":roomScene==="tower-records"?towerLight:undefined,"data-room-scene":roomScene===')
    monitor = '(0,r.jsx)("span",{className:"kyoka-monitor","aria-hidden":true})'
    orbit = '(0,r.jsx)("div",{className:"ambient-orbit orbit-one"'
    js = sub_once(js, orbit, 'roomScene==="kyoka"&&' + monitor + ',' + orbit)
    js = sub_once(js, '"data-sample":id,', '"data-sample":id,children:id==="kyoka"&&' + monitor +
                  ',"data-lighting":id==="tower-records"?towerLight:undefined,')
    anchor = '(0,r.jsxs)("label",{children:[(0,r.jsx)("input",{type:"checkbox",checked:railVisible,'
    return sub_once(js, anchor, '''roomScene === "tower-records" && (0,r.jsxs)("fieldset", {
      className: "tower-lighting",
      children: [
        (0,r.jsx)("legend", {children: "タワレコの照明"}),
        ...[["blue", "青照明"], ["warm", "暖色照明"]].map(([id, label]) =>
          (0,r.jsxs)("label", {children: [
            (0,r.jsx)("input", {type: "radio", name: "tower-light", value: id,
              checked: towerLight === id, onChange: () => setTowerLight(id)}),
            label
          ]}, id))
      ]
    }),
    ''' + anchor)


def attribution(js, html):
    changes = [
        ('const autoStageSmile =', 'const [activeQuote,setActiveQuote]=(0,n.useState)(null);\nconst autoStageSmile ='),
        ('((e,a,r=!1,aloud)=>{autoStageSmile', '((e,a,r=!1,aloud,quote=null)=>{setActiveQuote(quote);autoStageSmile'),
        ('{role:"assistant",content:s}', '{role:"assistant",content:s,quote}'),
        ('q(a.emotion,a.text,!0,meetVoice);return a.text', 'q(a.emotion,a.text,!0,meetVoice,a.quote);return {text:a.text,quote:a.quote}'),
        ('{ message, reply }]);', '{ message, reply:reply.text, quote:reply.quote }]);'),
        ('exchanges.map(({ message, reply }, index)', 'exchanges.map(({ message, reply, quote }, index)'),
        ('("b", { children: idolName })', '("b", { children: quote ? quoteCaption(quote) : idolName + " · 創作" })'),
        ('className:"dialogue-meta",children:[(0,r.jsx)("span",{children:"れおな"})',
         'className:"dialogue-meta",children:[(0,r.jsx)("span",{children:"れおな"}),activeQuote&&(0,r.jsx)("small",{className:"quote-source",children:quoteCaption(activeQuote)})'),
        ('"あなた":"れおな \\xb7 創作"', '"あなた":e.quote?quoteCaption(e.quote):"れおな · 創作"'),
        ('text:"れおなをイメージした非公式ファンアートだよ。ここでの言葉はすべて創作。表情とひとことを楽しんでね。',
         'text:"ここは、れおなをイメージしたお部屋だよ。気になるセリフがあったら、話しかけてみてね。'),
    ]
    for before, after in changes:
        js = sub_once(js, before, after)
    notes = [
        f'「{VIDEO_LABEL}」は制作者が特典会で受け取った動画の書き起こしです。',
        f'「{CHEKI_LABEL}」はチェキに書かれた言葉を読みやすく整えたものです。',
        'ひとこと会話や表情のセリフは、SNSや特典会での言葉を参考に創作したものです。',
        '読み上げには本人の声をベースに作った合成音声を使用しています。',
    ]
    js = sub_once(js, '(0,r.jsxs)("p",{className:"connection-note",children:["セリフは全て創作です。",(0,r.jsx)("br",{}),"参考音声をもとにした合成音声です。"]})',
                  '(0,r.jsx)("ul",{className:"connection-note",children:' + json.dumps(notes, **COMPACT)
                  + '.map(note=>(0,r.jsx)("li",{children:note},note))})')
    note_list = '<ul class="connection-note">' + ''.join(f'<li>{escape(note)}</li>' for note in notes) + '</ul>'
    html, count = re.subn(r'<(p|ul) class="connection-note">.*?</\1>', lambda _: note_list, html, flags=re.S)
    assert count == 1
    return js, html


def expression_voice(js):
    js = sub_once(js, '((e,t=d)=>{let a=++z.current;',
                  '((e,t=d,emotion,recordingOnly=false)=>{const teary = emotion === "cry";let a=++z.current;')
    js = sub_once(js, '$(s,aloud)', '$(s,aloud,e,excerpt!==null)')
    js = sub_once(js, 'const changeVoice=e=>{h(e),j(""),e?$(a,!0):stopRoomSpeech()}',
                  'const changeVoice=enabled=>{h(enabled),j(""),enabled?$(a,true,e,memoryExcerpt!==null):stopRoomSpeech()}')
    js = sub_once(js, 'startReonaAudio(slot, clip, clock, stillCurrent, finished, fallback)',
                  'startReonaAudio(slot, clip, clock, stillCurrent, finished, fallback, teary)')
    js = sub_once(js, 'r,systemVoice)}catch', 'r,systemVoice,teary)}catch')
    # A small speed change with natural pitch tracking avoids time-stretching the clips.
    js = sub_once(js, '  player.src = new URL', '''  player.defaultPlaybackRate = teary ? 0.96 : 1;
  player.playbackRate = player.defaultPlaybackRate;
  player.preservesPitch = !teary;
  player.volume = teary ? 0.91 : 1;
  player.src = new URL''')
    return sub_once(js, 'i.rate=.94,i.pitch=1.05,',
                    'i.rate = teary ? 0.90 : 0.94, i.pitch = teary ? 1.01 : 1.05, i.volume = teary ? 0.91 : 1,')


def voice_bank(js, required_texts):
    bank = json.loads((ROOT / "voice/index.json").read_bytes())
    missing = required_texts - bank.keys()
    assert not missing, f"Missing voice recordings: {sorted(missing)}"
    clips = {}
    readings = {}
    for text, entry in bank.items():
        assert (ROOT / "voice" / entry["file"]).is_file()
        cues = entry["vowels"]
        assert len(cues) == len(entry["envelope"]) and set(cues) <= set("aiueon-"), entry["file"]
        clips[text] = [entry["file"], b64encode(bytes(entry["envelope"])).decode("ascii"), cues]
        if "reading" in entry:
            readings[text] = entry["reading"]
    js = sub_once(js, "new SpeechSynthesisUtterance(e)",
                  "new SpeechSynthesisUtterance(recordedReadings.get(e) ?? chekiLines.find(line => line.text === e)?.reading ?? e)")
    begin = js.index("const recordedReonaLines=")
    end = js.index(";\nfunction stopReonaAudio", begin)
    overrides = "const recordedReadings=new Map(" + json.dumps(list(readings.items()), **COMPACT) + ");\n"
    return js[:begin] + overrides + "const recordedReonaLines=" + json.dumps(clips, **COMPACT) + js[end:]


def build():
    entry = ROOT / "index.html"
    html = entry.read_text("utf8").replace(f"/{ROOM}/", PREFIX)
    previous_js, = set(re.findall(r'page-[0-9a-f]{16}\.js', html))
    previous_css, = set(re.findall(r'/css/([0-9a-f]{16}\.css)', html))
    js = (CHUNKS / BASE_PAGE).read_text("utf8")
    js, html = wardrobe(js, html)
    js = install_smile_render(js, sub_once)
    js = venue_backgrounds(js)
    topics = json.loads((DATA / "original-dialogue.json").read_bytes())
    expressions = json.loads((DATA / "expression-dialogue.json").read_bytes())
    support = json.loads((DATA / "support-lines.json").read_bytes())
    memory_lines = json.loads((DATA / "memory-lines.json").read_bytes())
    dialogue = (DATA / "dialogue.js").read_text("utf8").replace("ORIGINAL_TOPICS", json.dumps(topics, **COMPACT))
    dialogue = sub_once(dialogue, "EXPRESSION_LINES", json.dumps(expressions, **COMPACT))
    continued = json.loads((DATA / "next-lines.json").read_bytes())
    dialogue += "\n" + sub_once((DATA / "continuation.js").read_text("utf8"), "NEXT_LINES", json.dumps(continued, **COMPACT))
    dialogue += "\n" + (DATA / "keepsake-replies.js").read_text("utf8")
    dialogue += "\n" + sub_once((DATA / "support-dialogue.js").read_text("utf8"), "SUPPORT_LINES", json.dumps(support, **COMPACT))
    dialogue += "\n" + sub_once((DATA / "personal-memory.js").read_text("utf8"), "MEMORY_LINES", json.dumps(memory_lines, **COMPACT))
    dialogue = sub_once(dialogue, "VIDEO_LABEL", json.dumps(VIDEO_LABEL, **COMPACT))
    dialogue = sub_once(dialogue, "CHEKI_LABEL", json.dumps(CHEKI_LABEL, **COMPACT))
    cheki = json.loads((DATA / "cheki-lines.json").read_bytes())
    assert cheki and len({line["id"] for line in cheki}) == len(cheki)
    assert len({line["source"] for line in cheki}) == len(cheki)
    assert all(date.fromisoformat(line["date"]).isoformat() == line["date"] for line in cheki)
    assert all(line["text"].strip() and line["scene"].strip() for line in cheki)
    assert all(line.get("lean", 0) in (-1, 0, 1) for line in cheki)
    assert all(line["emotion"] in {"neutral", "wave", "shy", "happy", "angry", "cry"} for line in cheki)
    dialogue = sub_once(dialogue, "CHEKI_LINES", json.dumps(cheki, **COMPACT))
    video = json.loads((DATA / "video-lines.json").read_bytes())
    sources = json.loads((DATA / "video-sources.json").read_bytes())
    assert video and len({line["id"] for line in video}) == len(video)
    assert len({line["text"] for line in video}) == len(video)
    assert all(line["scene"].strip() and line["text"].strip() for line in video)
    assert all(line["cue"].strip() for line in video)
    assert all(line["emotion"] in {"neutral", "wave", "shy", "happy", "angry", "cry"} for line in video)
    assert all(0 <= line["start"] < line["end"] <= sources[line["source"]]["seconds"] for line in video)
    # Only the capture date (MP4 udta/date or QuickTime creationdate) of the matching SHA-256.
    # File timestamps and movie header times may be from a later export.
    for line in video:
        if recorded_on := sources[line["source"]].get("recordedOn"):
            line["date"] = date.fromisoformat(recorded_on).isoformat()
    dialogue = dialogue.replace("VIDEO_LINES", json.dumps(video, **COMPACT))
    js = sub_once(js, "function careReply(", dialogue + "\nfunction careReply(")
    js = sub_once(js, "(meetVoice!==undefined&&meetTopicReply(e))||", "extraRoomReply(e,H.current,meetVoice!==undefined,videoId)||")
    js = sub_once(js, 'audienceCheer ? normalized.replace', '(audienceCheer || /(?:ずっと|いつも)応援して(?:る|います)/u.test(normalized)) ? normalized.replace')
    original_prompts = ["話を聞いて", "ちょっと不安", "手を振って"]
    prompts = [*original_prompts, "お腹すいた", "チェキ撮ろう"]
    js = sub_once(js, json.dumps(original_prompts, **COMPACT), json.dumps(prompts, **COMPACT))
    chips = "".join("<button>" + escape(prompt) + "</button>" for prompt in prompts)
    html, count = re.subn(r'<div class="suggestions">.*?</div>', lambda _: '<div class="suggestions">' + chips + '</div>', html, count=1)
    assert count == 1
    js, html = attribution(js, html)
    js = install_support_dialogue(js, sub_once)
    js, html = apply_memory_layout(js, html, sub_once)
    mobile_chat = (DATA / "mobile-chat.js").read_text("utf8")
    js = sub_once(js, "function careReply(", mobile_chat + "\nfunction careReply(")
    js = sub_once(js, "const renderChatForm=", """(0,n.useEffect)(() => {
      if (!N && !visualOnly && !meetOpen) return mountMobileChat(roomNode.current);
    }, [N, visualOnly, meetOpen]);
    const renderChatForm=""")
    js = sub_once(js, 'if(!N&&!visualOnly&&!meetOpen)X.current?.scrollIntoView({block:"nearest",behavior:"smooth"})',
                  '''if (!N && !visualOnly && !meetOpen && X.current) {
      const history = X.current.parentElement;
      if (window.matchMedia(mobileChatScreen).matches) history.scrollTop = history.scrollHeight;
      else X.current.scrollIntoView({block:"nearest",behavior:"smooth"});
    }''')
    js = photo_pose(js, sub_once)
    js, html = install_personal_conversation(js, html, memory_lines, sub_once)
    js, html = install_conversation_entry(js, html, sub_once)
    js = room_ux(js, sub_once)
    js, html = install_smile_controls(js, html, sub_once)
    js, html = install_room_display(js, html, sub_once)
    js, html = hairstyle_switch(js, html)
    js = sub_once(js, '||careReply(e,H.current,live?.emotion==="stageSmile")',
                  '||(!live && meetVoice===undefined && conversationalReply(e,H.current,hairStyle,C))||careReply(e,H.current,live?.emotion==="stageSmile")')
    js = sub_once(js, 't(e),F(e=>e+1),i(s),$(s,aloud)',
                  'H.current.lastTurn=quote?.id ?? replyKeys.get(s);t(e),F(e=>e+1),i(s),$(s,aloud)')
    js = sub_once(js, 'listeningLines[2]]):"今は用意された言葉で返す、ひとこと会話だよ。「応援して」や「一緒にお茶しよう」って、話しかけてみてね。"',
                  'listeningLines[2]]):continuation(H.current,"retry").text')
    required = {line["text"] for line in video + cheki}
    required.update(memory_lines.values())
    required.update(line for _, *lines in continued.values() for line in lines)
    required.update(text for topic in topics for text in topic["lines"])
    for collection in (expressions, support):
        required.update(text for group in collection.values() for text in group)
    js = voice_bank(js, required)
    js = expression_voice(js)
    js = install_performance(js, sub_once)
    js, html = install_mobile_stage(js, html, sub_once)
    js, html = install_turntable(js, html, sub_once, fingerprint, HAIR_LABELS)
    css = "\n".join(path.read_text("utf8") for path in [STYLES / BASE_STYLE, DATA / "wardrobe.css", DATA / "memory-layout.css", DATA / "mobile-chat.css", DATA / "conversation-entry.css", DATA / "room-ux.css", DATA / "venue-backgrounds.css", DATA / "comparison.css", DATA / "mobile-stage.css", DATA / "turntable.css"])
    js_bytes = brand(js.replace(f"/{ROOM}/", PREFIX), SITE).encode()
    css_bytes = css.encode()
    page = "page-" + fingerprint(js_bytes) + ".js"
    style = fingerprint(css_bytes) + ".css"
    (CHUNKS / page).write_bytes(js_bytes)
    (STYLES / style).write_bytes(css_bytes)
    # The HTML and Next navigation/flight payloads must point at the same files.
    for path in [entry, ROOT / "manifest.webmanifest", *CHUNKS.parent.glob("webpack-*.js"),
                 *ROOT.glob("*.txt"), *(ROOT / "404").glob("*.html"), ROOT / "404.html",
                 *(ROOT / "_not-found").glob("*.html"), *(ROOT / "_not-found").glob("*.txt")]:
        old = path.read_bytes()
        updated = (html.encode() if path == entry else old).replace(previous_js.encode(), page.encode()).replace(previous_css.encode(), style.encode())
        updated = updated.replace("REONA ROOM — れおなの非公式ファンアート".encode(), b"REONA ROOM")
        updated = brand(updated.decode().replace(f"/{ROOM}/", PREFIX), SITE).encode()
        if updated != old:
            path.write_bytes(updated)
    # Cached HTML can still request previous content-addressed assets.
    print(page, style)


if __name__ == "__main__":
    build()
