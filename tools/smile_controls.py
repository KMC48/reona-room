"""Add the two everyday smiles and keep the stage eye switch on a single control."""


def install(js, html, replace):
    happy = '{id:"happy",label:"笑う",english:"SMILE",frame:3}'
    teeth = '{id:"happyTeeth",label:"笑う②",english:"SOFT SMILE",frame:0}'
    js = replace(js, happy, happy.replace('笑う', '笑う①') + ',' + teeth)

    # The closed stage variant shares the menu choice and recorded dialogue with the open version.
    js = replace(js, 'function stageAudienceReply(', '''function expressionChoiceId(id) {
  return id === "stageSmileClosed" ? "stageSmile" : id;
}
function expressionFaceLabel(id) {
  if (id === "stageSmile") return "ステージ笑顔（目を開けた笑顔）";
  if (id === "stageSmileClosed") return "ステージ笑顔（目を閉じた笑顔）";
  return I.find(item => item.id === id)?.label;
}
function stageAudienceReply(''')
    js = replace(js, '${I.find(e=>e.id===t)?.label}', '${expressionFaceLabel(t)}')
    js = replace(js, 'onTouch:()=>{A(!1),q("shy")}', 'onTouch:()=>{A(false);q(e)}')
    js = replace(js, 'let s=a||chooseCareLine(H.current,"expression-"+e,expressionReplies[e]);',
                 '''const linesFor = e === "happyTeeth" ? "happy" : expressionChoiceId(e);
  let s=a||chooseCareLine(H.current,"expression-"+linesFor,expressionReplies[linesFor]);''')
    js = replace(js, 'function W(e=L,meetVoice,historyLabel){', '''const selectExpression=(0,n.useCallback)(id=>{
  A(false);
  q(id === "stageSmile" && e === "stageSmile" ? "stageSmileClosed" : id);
},[e,q]);
function W(e=L,meetVoice,historyLabel){''')
    js = replace(js, 'let et=I.find(t=>t.id===e);', 'let et=I.find(t=>t.id===expressionChoiceId(e));')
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

    return js, html
