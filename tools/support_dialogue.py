"""Wire the room's shared text router into the static export and the timed meet."""

def install(js, replace):
    js = replace(js, 'const care=careReply(e,H.current,',
                 'const care=supportReply(e,H.current,meetVoice!==undefined)||careReply(e,H.current,')
    # The new router also covers every phrase in the baseline danger rule.
    js = replace(js, 'careTopics.find(item => item.match.test(item.id === "cheer" ? encouragement : normalized))',
                 '''careTopics.find(item => item.id !== "danger" && item.match.test(
    item.id === "cheer" ? encouragement : item.id === "low"
      ? normalized.replace(/辛い(?=もの|物|ラーメン|カレー|料理|食べ物)/gu,"からい") : normalized))''')
    js = replace(js, 'let n=H.current[e]||0;H.current[e]=n+1;let s=a||_[e][n%_[e].length];',
                 '''if (!a) { H.current.support=null; H.current.listening=false; }
  let s=a||chooseCareLine(H.current,"expression-"+e,expressionReplies[e]);''')
    js = replace(js, 'if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void l(a);',
                 'if(H.current.support||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void l(a);')
    info = '{href:"https://www.mhlw.go.jp/mamorouyokokoro/",target:"_blank",rel:"noopener noreferrer",children:"相談先を探す（厚生労働省）"}'
    js = replace(js, 'activeQuote&&(0,r.jsx)("small",{className:"quote-source"',
                 f'H.current.support&&(0,r.jsx)("a",{info}),activeQuote&&(0,r.jsx)("small",{{className:"quote-source"')
    js = replace(js, 'return {text:a.text,quote:a.quote}', 'return {text:a.text,quote:a.quote,support:!!H.current.support}')
    # A support exchange remains readable, with follow-up input available until
    # the visitor chooses to finish. The next timed round gets a new deadline.
    js = replace(js, 'return Math.min(deadline.current.clock', 'if (!deadline.current) return Infinity;\n        return Math.min(deadline.current.clock')
    js = replace(js, 'setExchanges(prior =>', 'if (reply.support) { deadline.current=null; setRemaining(null); }\n        setExchanges(prior =>')
    js = replace(js, 'const ms = timeLeft();', 'const ms = timeLeft();\n            if (!Number.isFinite(ms)) return;')
    start = 'phase === "live" && (0, jsx_runtime_1.jsxs)("div", { className: "meet-countdown"'
    js = replace(js, start, f'phase === "live" && remaining === null && (0, jsx_runtime_1.jsxs)("p",{{className:"meet-note",children:["時間を気にせず話せます。 ",(0, jsx_runtime_1.jsx)("a",{info})]}}),phase === "live" && remaining !== null && ' + start.split(" && ",1)[1])
    return js
