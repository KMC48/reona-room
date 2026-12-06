const supportLines = SUPPORT_LINES;
const wishToDisappear = /(?:消|き)え(?:たい|たくな(?:る|った|って)|(?:てしま|ちゃ)いたい|てなくなりたい|た(?:ほう|方)がいい)|(?:い|居)なくな(?:りたい|ってしまいたい|った(?:ほう|方)がいい)/u;
const wishToDie = /死(?:にたい|んでしまいたい|にたくな(?:る|った|って)|のうと思|ぬつもり)|しにたい|自殺(?:したい|しよう|するつもり)|(?:自分|じぶん)を(?:傷つけ|きずつけ|殺し)たい/u;
const hopeless = /(?:生|い)き(?:る|てい?る|てい?ても|てく|ていく)(?:こと)?(?:の|って)?(?:意味|いみ|価値)(?:が|なんて|は|も)?(?:ない|無い|わからな|分からな|見つからな)|(?:生|い)き(?:てい?)?たく(?:は)?ない|生きるの(?:が|は)?(?:つらい|しんどい)/u;
const indirectWish = /(?:私|僕|わたし|ぼく|自分|じぶん)(?:なんか|なんて|は|が|って)?(?:もう)?(?:い|居)ない(?:方|ほう)が(?:いい|良い)|(?:人生|命)を(?:もう)?終わらせたい|生(?:きる|きていく)の(?:が|に)?(?:もう)?疲れた/u;
const imminentHarm = /今(?:すぐ|から|まさに).{0,10}(?:死ぬ|死のう|自殺する|命を絶つ|自分を(?:傷つけ|切り)そう|自分を傷つける)|(?:もう|さっき|今)?(?:自分を傷つけ|自傷し)(?:てしまった|ちゃった|た)|(?:薬を(?:大量に|たくさん|一気に)|(?:大量の薬|薬を飲みすぎ))(?:飲んだ|飲んじゃった|飲んでしまった|た)|自分を傷つけ(?:てしまい|ちゃい)?そう/u;
const urgentAnswer = /^(?:(?:うん|はい|そう|そうだよ|ある|あるよ|たぶん|わからない|分からない|危ない|助けて|たすけて)|(?:今は?|もう)?(?:安全じゃない|大丈夫じゃない|ひとりだと危ない|傷つけそう|やってしまいそう|止められない))[。!！…]*$/u;
const safeAnswer = /^(?:ううん|いいえ|ない(?:よ|です)?|(?:今は?|今すぐは)?(?:ない|大丈夫|安全)(?:だよ|です)?|(?:今は?|今すぐは)?(?:傷つけるつもりはない|しない(?:よ)?))[。!！…]*$/u;

function supportReply(message, memory, inMeet) {
  const text = message.normalize("NFKC").replace(/\s+/gu, "")
    .replace(/[ァ-ヶ]/gu, c => String.fromCharCode(c.charCodeAt(0) - 96));
  const pending = memory.support;
  function respond(kind) {
    delete memory.momentPrompt;
    memory.support = kind;
    memory.listening = true;
    return {emotion: "neutral", text: chooseCareLine(memory, "support-" + kind, supportLines[kind])};
  }
  const disclosure = text.replace(/(?:消えたい|死にたい|いなくなりたい)(?:(?:わけ|訳|ん)(?:じゃ|では)ない|気持ち(?:は|が)ない)|自分を傷つけそう(?:に|では|じゃ)ない/gu, "");
  if (/(?:友達|友だち|友人|家族|親友|妹|弟|姉|兄|同僚)(?:が|から).{0,8}(?:消えたい|死にたい|いなくなりたい)[」』]?(?:って|と)(?:言|い|話|相談|連絡)/u.test(disclosure)
      && !/(?:自分|私|僕|わたし|ぼく)も.{0,4}(?:消えたい|死にたい|いなくなりたい)/u.test(disclosure)) return respond("someone");
  if (/今(?:すぐ|から).{0,6}(?:死にたい|自殺し(?:たい|ます|よう))|(?:もう|今)自殺する/u.test(disclosure)) return respond("urgent");
  if (pending && /(?:もう|今)実行(?:する|しそう)/u.test(disclosure)) return respond("urgent");
  if (imminentHarm.test(disclosure)) return respond("urgent");
  if (wishToDisappear.test(disclosure) || wishToDie.test(disclosure) ||
      hopeless.test(disclosure) || indirectWish.test(disclosure)) return respond("check");
  if (pending) {
    if ((pending === "check" && urgentAnswer.test(text)) || /(?:安全|大丈夫)(?:じゃ|では)ない|止められない/u.test(text)) return respond("urgent");
    if (/連絡(?:できた|した(?!い)|してみた)|電話(?:できた|した(?!い))|(?:友達|家族|人)が来てくれた/u.test(text)) return respond("reached");
    if ((pending === "check" && safeAnswer.test(text)) || /^(?:今は|今すぐは)(?:安全|大丈夫|傷つけるつもりはない)(?:です|だよ)?[。!…]*$/u.test(text)) return respond("safer");
    if (/傷つけそう/u.test(disclosure)) return respond("urgent");
    if (/^(?:今は?|今も)?(?:ひとり|一人|1人)(?:ぼっち|きり|です|だよ|だ|でいる)?[。!…]*$|誰もいない|だれもいない|連絡できる人がいない|誰にも連絡できない/u.test(text)) return respond("company");
    if (/^(?:うん|はい|そう|まだ|わからない|分からない|ありがとう|聞いて|きいて|つらい|しんどい|どうしたらいい)[。!！…]*$/u.test(text)) return respond(pending === "urgent" ? "urgent" : "listen");
  }
  if (!inMeet && !pending) {
    const personal = personalMemoryReply(message, memory);
    if (personal) return personal;
  }
  const loss = /推しろす|推し(?:が|の)(?:いなくな|卒業|引退|活動終了)|推しに(?:もう)?会えな|推しを失/u.test(text);
  if (loss || /もう限界|何もかも(?:嫌|いや)|もう(?:全部)?(?:嫌|いや)|心が折れ|もうむり|もう無理|誰にも必要とされてな/u.test(text)) {
    memory.support = null;
    memory.listening = true;
    const topic = loss ? "loss" : "overwhelmed";
    return {emotion:"neutral", text:chooseCareLine(memory, topic, supportLines[topic])};
  }
  if (pending) {
    // Keep listening to unstructured answers until the visitor switches topics.
    const raw = message.normalize("NFKC").replace(/\s+/gu, "");
    const nextTopic = originalTopics.some(topic => topic.match.test(raw)) ||
      videoCues.some(cue => cue.match.test(raw) || cue.line.scene === raw) ||
      /^(?:動画メッセージ|チェキメッセージ|特典会でもらった言葉|(?:チェキ)?C\d{2}|手を振って|笑って|照れて|アンコール[!！]*|話題を変えたい|別の話にしよう)$/iu.test(raw);
    if (!nextTopic) return respond(pending === "urgent" ? "urgent" : "listen");
    memory.listening = false;
  }
  memory.support = null;
  return null;
}
