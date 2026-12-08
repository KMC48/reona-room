"""Place the message collections and shared controls in the exported room."""
import json
import re


COLLECTIONS = (("video", "動画メッセージ"), ("cheki", "チェキメッセージ"))
HEADING = "特典会でもらった言葉"
GUIDE = "動画かチェキを選ぶと、メッセージが表示されます。音声がオンのときは、れおなが読み上げます。"


def memory_section():
    buttons = "".join(
        f'<button type="button"><i class="memory-icon {icon}" aria-hidden="true"></i>{label}</button>'
        for icon, label in COLLECTIONS
    )
    html = (f'<section class="memory-section" aria-labelledby="memory-heading"><h2 id="memory-heading">{HEADING}</h2>'
            f'<p class="memory-guide">{GUIDE}</p>'
            f'<div class="memory-choices">{buttons}</div></section>')
    choices = json.dumps(COLLECTIONS, ensure_ascii=False, separators=(",", ":"))
    js = (
        '(0,r.jsxs)("section",{className:"memory-section","aria-labelledby":"memory-heading",children:['
        f'(0,r.jsx)("h2",{{id:"memory-heading",children:"{HEADING}"}}),'
        f'(0,r.jsx)("p",{{className:"memory-guide",children:"{GUIDE}"}}),'
        '(0,r.jsx)("div",{className:"memory-choices",children:' + choices + '.map(([icon,label])=>'
        '(0,r.jsxs)("button",{type:"button",onClick:()=>W(label,undefined,false),children:['
        '(0,r.jsx)("i",{className:"memory-icon "+icon,"aria-hidden":true}),label]},icon))}),'
        'activeQuote&&(0,r.jsxs)("div",{className:"memory-reading",children:['
        '(0,r.jsx)("small",{children:quoteCaption(activeQuote)}),(0,r.jsx)("p",{children:activeQuote.text}),'
        'activeQuote.kind==="cheki"&&(0,r.jsxs)("label",{className:"cheki-picker",children:['
        '(0,r.jsx)("span",{children:"チェキを選ぶ"}),'
        '(0,r.jsx)("select",{"aria-label":"チェキを選ぶ",value:activeQuote.source,onChange:event=>{'
        'const choice=event.currentTarget.selectedOptions[0];W("チェキ "+choice.value,undefined,"チェキ · "+choice.label)},'
        'children:chekiByDate.map(card=>(0,r.jsx)("option",{value:card.source,'
        'children:card.dateLabel+"　"+card.scene},card.source))})]})]})]})'
    )
    return js, html


def apply_memory_layout(js, html, replace_once):
    menu_js, menu_html = memory_section()
    # Route on the unique card key while showing the selected date and scene in history.
    # historyLabel false: a collection button, which logs nothing for the visitor and keeps their draft.
    js = replace_once(js, 'function W(e=L,meetVoice){', 'function W(e=L,meetVoice,historyLabel){')
    js = replace_once(js, 'if(meetVoice===undefined)k("");', 'if(meetVoice===undefined&&historyLabel===undefined)k("");')
    js = replace_once(js, 'O(t=>[...t.slice(-14),{role:"user",content:e}]);',
                      'historyLabel===false||O(t=>[...t.slice(-14),{role:"user",content:historyLabel??e}]);')
    conversation = '(0,r.jsxs)("section",{className:"conversation-section"'
    js = replace_once(js, conversation, menu_js + "," + conversation)

    # Reuse the portrait toolbar's voice action in every mode.
    start = js.index('(0,r.jsxs)("div",{className:"voice-row"')
    end = js.index('(0,r.jsx)("ul",{className:"connection-note"', start)
    js = js[:start] + js[end:]
    voice = 'N&&(0,r.jsxs)("button",{\n  type:"button",className:"stage-screen stage-voice"'
    js = replace_once(js, voice, voice.removeprefix('N&&'))
    js = replace_once(js, ',\n    (0,r.jsx)("span",{className:"voice-label",children:d?"音声オン":"音声オフ"})', '')
    fullscreen = 'N&&(0,r.jsxs)("button",{\n          type:"button",className:"stage-screen"'
    js = replace_once(js, fullscreen, 'y&&(0,r.jsx)("p",{className:"voice-note",role:"status",children:y}),' + fullscreen)

    js = replace_once(js, ',C&&!N&&!visualOnly&&renderMeet()', '')
    controls_end = ']})]}),N&&railVisible'
    offline = '(0,r.jsx)("button",{type:"button",className:"meet-trigger",disabled:true,"aria-haspopup":"dialog",children:"特典会モード"})'
    js = replace_once(js, controls_end, ',!N&&!visualOnly&&(0,r.jsx)("div",{className:"meet-entry",children:C?renderMeet():' + offline + '})' + controls_end)

    # The compact full-screen footer keeps the ticket accessible beside the chat input.
    js = replace_once(js, 'C&&N&&!visualOnly&&renderMeet(),', '')
    js = replace_once(js, 'N&&!visualOnly&&renderChatForm(true)',
                      'N&&!visualOnly&&(0,r.jsxs)("div",{className:"focus-interactions",children:[C&&renderMeet(),renderChatForm(true)]})')
    js = replace_once(js, 'className: "meet-trigger", type: "button",',
                      'className: "meet-trigger", type: "button", "aria-label": "特典会モード", title: "特典会モード",')

    # The project rebuilds its current HTML export. Reuse the already-moved markup on a second build.
    current_section = re.search(r'<section class="memory-section"[^>]*>.*?</section>', html, re.S)
    if current_section:
        html = replace_once(html, current_section[0], menu_html)
    else:
        audio_html = re.search(r'<div class="voice-row">.*?</button>.*?</div>', html, re.S)
        if not audio_html:
            raise ValueError("Missing audio control in the initial HTML")
        html = replace_once(html, audio_html[0], '')
        html = replace_once(html, '<section class="conversation-section"', menu_html + '<section class="conversation-section"')
        html = replace_once(html, '</aside>', '<div class="meet-entry"><button type="button" class="meet-trigger" disabled="" aria-haspopup="dialog">特典会モード</button></div></aside>')
    html = re.sub(r'<div class="room-audio">.*?</header>', '</header>', html, count=1, flags=re.S)
    if 'class="stage-screen stage-voice"' not in html:
        voice_button = ('<button type="button" class="stage-screen stage-voice" disabled="" aria-pressed="false" '
                        'aria-label="音声をオンにする" title="音声をオンにする">'
                        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" '
                        'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
                        '<path d="M11 5 6 9H3v6h3l5 4z"></path><path d="m16 9 5 6m0-6-5 6"></path></svg></button>')
        html = replace_once(html, '</fieldset><button data-slot="button"', '</fieldset>' + voice_button + '<button data-slot="button"')
    return js, html
