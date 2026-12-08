"""Make conversation the entry point in both the prerendered and hydrated room."""
from html import escape
import json
import re


STARTERS = ("思い出をひとつ話したい", "会えなくてさみしい", "今日はちょっと聞いて")
MORE_STARTERS = ("話を聞いて", "ちょっと不安", "手を振って", "お腹すいた", "チェキ撮ろう")
START_LABEL = "れおなに話しかける"
FINISH_LABEL = "会話を終える"
MORE_LABEL = "気分に合わせて、ひとこと"


def suggestions(choices, static=False):
    if static:
        return '<div class="suggestions">' + "".join(
            f'<button type="button">{escape(choice)}</button>' for choice in choices
        ) + '</div>'
    values = json.dumps(choices, ensure_ascii=False, separators=(",", ":"))
    return ('(0,r.jsx)("div",{className:"suggestions",children:' + values +
            '.map(choice=>(0,r.jsx)("button",{type:"button",onClick:()=>W(choice),children:choice},choice))})')


def panel_html(panel):
    def fragment(pattern):
        result = re.search(pattern, panel, re.S)
        if not result:
            raise ValueError(f"Missing room panel element: {pattern}")
        return result[0]

    form = fragment(r'<form class="chat-form".*?</form>')
    archive = fragment(r'<section class="memory-section".*?</section>')
    quote_buttons = fragment(r'<div class="quote-buttons">.*?</div>')
    emotion = fragment(r'<(?:section|details) class="emotion-section".*?</(?:section|details)>')
    # The existing expression buttons and playback switch stay inside the disclosure.
    grid = emotion[emotion.index('<div class="emotion-grid">'):emotion.rindex('</')]
    return (
        '<section class="conversation-section" aria-labelledby="conversation-heading">'
        '<div class="conversation-heading"><h1 id="conversation-heading">ひとこと会話</h1></div>'
        + suggestions(STARTERS, static=True) + form
        + f'<details class="chat-more"><summary>{MORE_LABEL}</summary>'
        + suggestions(MORE_STARTERS, static=True) + quote_buttons + '</details></section>'
        + archive
        + '<details class="emotion-section"><summary><h2 id="emotion-heading">表情を選択</h2></summary>'
        + grid + '</details>'
        + panel[panel.index('<ul class="connection-note">'):]
    )


def install(js, html, replace):
    start_anchor = ']}),(0,r.jsxs)("div",{className:"stage-bottom"'
    js = replace(js, start_anchor, ',!N&&!visualOnly&&!meetOpen&&!conversationActive&&'
                 '(0,r.jsx)("button",{type:"button",className:"conversation-start",'
                 f'onClick:startPersonalConversation,children:"{START_LABEL}"}})' + start_anchor)
    js = replace(js, "const renderChatForm=", """const [entryStarted,setEntryStarted]=(0,n.useState)(false);
    const conversationActive = entryStarted || U.length > 0 || L.length > 0;
    function startPersonalConversation() {
      roomNode.current?.querySelector(".conversation-section .chat-form input")?.focus();
    }
    const renderChatForm=""")
    js = replace(js, 'value:L,onChange:e=>k(e.target.value),maxLength:600',
                 'value:L,onFocus:()=>setEntryStarted(true),onChange:e=>k(e.target.value),maxLength:600')

    def section(name):
        return '(0,r.jsxs)("section",{className:"' + name + '"'

    emotion, archive, chat, quotes = [js.index(section(name)) for name in
                                     ("emotion-section", "memory-section", "conversation-section", "quotes-section")]
    note = js.index('(0,r.jsx)("ul",{className:"connection-note"', quotes)
    emotion_grid = js[js.index('(0,r.jsx)("div",{className:"emotion-grid"', emotion):archive].removesuffix("]}),")
    archive_js = js[archive:chat]
    history_and_form = js[js.index("U.length>0&&", chat):quotes].removesuffix("]}),")
    quote_buttons = js[js.index('(0,r.jsx)("div",{className:"quote-buttons"', quotes):note].removesuffix("]}),")

    finish = ('(0,r.jsx)("button",{type:"button",className:"conversation-finish",'
              f'onClick:finishPersonalConversation,children:"{FINISH_LABEL}"}})')
    conversation_js = (
        section("conversation-section") + ',"aria-labelledby":"conversation-heading",'
        '"data-starters-open":entryStarted&&!U.length&&!L?"true":undefined,children:['
        '(0,r.jsxs)("div",{className:"conversation-heading",children:['
        '(0,r.jsx)("h1",{id:"conversation-heading",children:"ひとこと会話"}),conversationActive&&'
        + finish + ']}),H.current.momentText&&(0,r.jsx)("p",{className:"conversation-memory-note",'
        'children:"思い出と履歴は「会話を終える」で消えます。"}),'
        + suggestions(STARTERS) + ',' + history_and_form + ','
        '(0,r.jsxs)("details",{className:"chat-more",children:['
        f'(0,r.jsx)("summary",{{children:"{MORE_LABEL}"}}),' + suggestions(MORE_STARTERS) + ','
        + quote_buttons + ']})]}),'
    )
    expression_js = ('(0,r.jsxs)("details",{className:"emotion-section",children:['
                     '(0,r.jsx)("summary",{children:(0,r.jsx)("h2",{id:"emotion-heading",children:"表情を選択"})}),'
                     + emotion_grid + ']}),')
    js = js[:emotion] + conversation_js + archive_js + expression_js + js[note:]
    js = replace(js, 'children:[C&&renderMeet(),renderChatForm(true)]',
                 'children:[C&&renderMeet(),renderChatForm(true),conversationActive&&!meetOpen&&'
                 '(0,r.jsx)("button",{type:"button",className:"conversation-finish",'
                 f'"aria-label":"{FINISH_LABEL}",title:"{FINISH_LABEL}",onClick:finishPersonalConversation,children:"終了"}})]')

    button = f'<button type="button" class="conversation-start">{START_LABEL}</button>'
    if button not in html:
        html = replace(html, '</p></div><div class="stage-bottom">',
                       '</p>' + button + '</div><div class="stage-bottom">')
    begin = html.index('<aside class="control-panel">') + len('<aside class="control-panel">')
    end = html.index('</aside>', begin)
    html = html[:begin] + panel_html(html[begin:end]) + html[end:]
    return js, html
