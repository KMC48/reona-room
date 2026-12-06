"""Add the two everyday smiles and keep the stage eye switch on a single control."""


def install(js, html, replace):
    happy = '{id:"happy",label:"笑う",english:"SMILE",frame:3}'
    teeth = '{id:"happyTeeth",label:"笑う②",english:"SOFT SMILE",frame:0}'
    js = replace(js, happy, happy.replace('笑う', '笑う①') + ',' + teeth)
    js = replace(js, 'Q=[i.A,s.A,l.A,o.A,c.A,d.A,p.A]', 'Q=[i.A,s.A,l.A,l.A,o.A,c.A,d.A,p.A]')

    # The closed stage variant shares the menu choice and recorded dialogue with the open version.
    js = replace(js, 'function stageAudienceReply(', '''function expressionChoiceId(id) {
  return id === "stageSmileClosed" ? "stageSmile" : id;
}
function expressionFaceLabel(id) {
  if (id === "stageSmile") return "ステージ笑顔（目を開けた笑顔）";
  if (id === "stageSmileClosed") return "ステージ笑顔（目を閉じた笑顔）";
  return I.find(item => item.id === id)?.label;
}
function stageEyeHint(id) {
  return id === "stageSmile" ? "次は目を閉じる" : "次は目を開ける";
}
function stageAudienceReply(''')
    js = replace(js, '${I.find(e=>e.id===t)?.label}', '${expressionFaceLabel(t)}')
    js = replace(js, 'let s=a||chooseCareLine(H.current,"expression-"+e,expressionReplies[e]);',
                 '''const linesFor = e === "happyTeeth" ? "happy" : expressionChoiceId(e);
  let s=a||chooseCareLine(H.current,"expression-"+linesFor,expressionReplies[linesFor]);''')
    js = replace(js, 'function W(e=L,meetVoice,historyLabel){', '''const selectExpression=(0,n.useCallback)(id=>{
  A(false);
  q(id === "stageSmile" && e === "stageSmile" ? "stageSmileClosed" : id);
},[e,q]);
function W(e=L,meetVoice,historyLabel){''')
    js = replace(js, 'let et=I.find(t=>t.id===e);', 'let et=I.find(t=>t.id===expressionChoiceId(e));')
    js = replace(js, '(e===t.id?"selected":""),"aria-pressed":e===t.id,onClick:()=>{A(!1),q(t.id)}',
                 '(et===t?"selected":""),"aria-pressed":et===t,title:t.id==="stageSmile"?'
                 '"同じボタンでもう一度選ぶと目の開閉を切り替えます":undefined,onClick:()=>selectExpression(t.id)')
    js = replace(js, 'children:t.english}', 'children:t.id==="stageSmile"&&et===t?stageEyeHint(e):t.english}')
    js = replace(js, '"aria-pressed":e===t.id,onClick:()=>{A(!1),q(t.id),setRailOpen(!1)}',
                 '"aria-pressed":et===t,title:t.id==="stageSmile"?"同じボタンでもう一度選ぶと目の開閉を切り替えます":undefined,'
                 'onClick:()=>{selectExpression(t.id);setRailOpen(false)}')

    # Keep the established number shortcuts (1–7); the new smile is available on 8.
    js = replace(js, 'let t=Number(e.key)-1;t>=0&&t<I.length&&(A(!1),q(I[t].id))',
                 'const id=["neutral","shy","happy","angry","wave","cry","stageSmile","happyTeeth"][Number(e.key)-1];'
                 'if(id)selectExpression(id)')
    js = replace(js, '()=>window.removeEventListener("keydown",e)},[q])',
                 '()=>window.removeEventListener("keydown",e)},[selectExpression])')
    js = replace(js, '["wave","shy","happy","stageSmile","angry","cry","neutral"]',
                 '["wave","shy","happy","stageSmile","angry","happyTeeth","cry","neutral"]')

    if '<span>笑う②</span>' not in html:
        label = '<span>笑う</span>'
        start = html.rindex('<button', 0, html.index(label))
        end = html.index('</button>', html.index(label)) + len('</button>')
        button = html[start:end]
        teeth_button = button.replace(label, '<span>笑う②</span>').replace('<small>SMILE</small>', '<small>SOFT SMILE</small>')
        html = html[:start] + button.replace(label, '<span>笑う①</span>') + teeth_button + html[end:]
    # Mirror the stage button's tooltip in the initial HTML to avoid a hydration mismatch.
    stage = 'emotion-button stage-smile-button" aria-pressed="false"'
    title = ' title="同じボタンでもう一度選ぶと目の開閉を切り替えます"'
    if stage + title not in html:
        html = replace(html, stage, stage + title)
    return js, html
