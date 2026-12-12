// Only predefined replies are indexed here. Visitor text stays in the current room.
const continuedLines = NEXT_LINES;
const replyKeys = new Map();
for (const [key, [, ...lines]] of Object.entries(continuedLines)) {
  for (const line of lines) replyKeys.set(line, key);
}
for (const topic of originalTopics) {
  topic.lines.forEach((line, i) => replyKeys.set(line, topic.id + i));
}

function continuation(memory, key) {
  const [emotion, ...lines] = continuedLines[key];
  return {emotion, text: chooseCareLine(memory, "reply-" + key, lines)};
}

// The first choice is also a useful way to discover that a quote can be answered.
const followUpPrompts = {
  "cheki-34": ["作ったよ！", "今、作ってるよ"],
  "memory-v04": ["僕も好きだよ", "こちらこそありがとう"],
  "memory-v06-b": ["頑張るね", "終わったよ！"],
  "memory-v11": ["あっという間だったね", "こちらこそ"],
  "cheki-81": ["あっという間だったね", "ありがとう"],
  "cheki-78": ["合格したよ！", "まだ勉強中"],
  "cheki-20": ["何のポーズだろう？", "もう一回！"],
  virtual: ["そうだよ！", "時間かかったけどね"],
  virtualTime: ["声が一番大変だった", "表情かな"],
  virtualYes: ["うん、そっくり", "声を頑張ったよ"],
  meal0: ["一杯が限界かな", "二杯いけるよ", "辛いの苦手"],
  oneBowl: ["どうぞ！", "あげないよ", "そんなに食べられるの？"],
  noodles0: ["北極！", "つけ麺かな"],
  hairChoice: ["ショート派", "ロング派", "どっちも！"],
  hairShort: ["似合ってるよ", "毛先がかわいい"],
  hairLong: ["似合ってるよ", "前髪が好き"],
  praise0: ["笑った顔", "目が好き", "全部！"],
  berry1: ["最初に食べる", "最後にとっておく"],
  rice0: ["鮭がいい", "梅干し", "ツナマヨ"],
  worked: ["もう家だよ", "まだ帰り道"],
  pose: ["やったよ！", "もう一枚撮ろう"]
};

function conversationalReply(message, memory, hairStyle, outfit) {
  const input = message.normalize("NFKC").replace(/\s+/gu, "").replace(/[。!！?？…〜~笑w]+$/u, "");
  const last = memory.lastTurn;
  const say = key => continuation(memory, key);
  const is = (...keys) => keys.includes(last);
  if (!input || memory.support || /^(?:動画メッセージ|チェキメッセージ|特典会でもらった言葉|(?:チェキ)?C\d+|手を振って|笑って|照れて|うるうる|むくれて|話題を変えたい|おやすみ|アンコール)$/iu.test(input)) return null;

  // The scene on screen resolves otherwise ambiguous answers like 「できたよ」.
  const archive = followKeepsake(input, memory);
  if (archive) return archive;
  if (/辛いもの|辛い物/u.test(input) && !is("meal0", "noodles0", "noodles1")) return null;
  if (/悲し|泣きたい|つらい|寂し|さみし|落ち込|しんど|助けて|不安|こわい|怖い|もう無理|つかれ|疲れ|休みたい|話を聞いて/u.test(input)) return null;
  if (/^(?:れおな(?:ちゃん)?[、は]?)?(?:ロング(?:ヘア)?とショート(?:ヘア)?|ショート(?:ヘア)?とロング(?:ヘア)?|髪型)[、はだと]*(?:どっち|どちら)/u.test(input)) return say("hairChoice");
  if (hairStyle === "twintails" && /^(?:れおな(?:ちゃん)?[、は]?)?(?:今日の|その)?(?:ツインテール|ツインテ|ついんてーる)(?:[、もがは]|似合|かわい|可愛|好き|いい|にした|だね|どう|$)/u.test(input)) return say("detail");
  if (/^(?:れおな(?:ちゃん)?[、は]?)?(?:髪(?:の毛)?(?:を)?(?:切った|変えた)|ショート(?:ヘア)?にした|ロング(?:ヘア)?にした|今日の髪型|その髪型|髪短くなった)/u.test(input))
    return say(hairStyle === "twintails" ? "detail" : hairStyle === "short" ? "hairShort" : "hairLong");
  if (/^(?:やっぱり?|僕は|今は|私は|れおなは)?ショート(?:ヘア)?(?:派|がいい|の方|のほう|が好き|も好き|かな|好き|いいね|似合|かわい|可愛|だね|が似合|も似合|に一票|$)/u.test(input))
    return say(hairStyle === "short" ? "shortFan" : "shortOther");
  if (/^(?:やっぱり?|僕は|今は|私は|れおなは)?ロング(?:ヘア)?(?:派|がいい|の方|のほう|が好き|も好き|かな|好き|いいね|似合|かわい|可愛|だね|が似合|も似合|に一票|$)/u.test(input))
    return say("longFan");
  if (is("hairChoice","hairShort","hairLong","clothes0","praise0","shortFan","shortOther","longFan")) {
    if (/^(?:セーラー服|ブレザー|メイド服|ステージ衣装|(?:その|今日の)?[Tt]シャツ|その衣装|今日の衣装)/u.test(input)) return null;
    if (/どっちも|どちらも|両方|ぜんぶ|全部/u.test(input)) return say("both");
    if (/目元|瞳|^目|おめめ/u.test(input)) return say("eyes");
    if (/笑顔|笑った|口元|えがお/u.test(input)) return say("smile");
    if (outfit === "stage" && /花|はなかざり/u.test(input)) return say("flower");
    if (outfit === "tshirt" && /ピンク|イラスト|プリント|絵柄/u.test(input)) return say("detail");
    if (outfit !== "sailor" && outfit !== "tshirt" && /リボン|りぼん/u.test(input)) return say("bow");
    if (/髪|毛先|前髪|似合|レース|袖|スカート|フリル|襟|色が|かわいいよ|可愛いよ|見えるよ/u.test(input)) return say("detail");
  }
  if (is("meal0","oneBowl","manyBowls","noodles0","noodles1","spice","notSpicy","sharing")) {
    if (/そんなに|食べられる|食べれる|ほんとに|無理でしょ|いけるの|いけるん/u.test(input)) return say("boast");
    if (/苦手|無理|食べられない|食べれない|食べない|0杯|ゼロ|辛くない/u.test(input)) return say("notSpicy");
    if (/(?:一|1)杯|いっぱいが|半杯/u.test(input)) return say("oneBowl");
    if (/何杯|[2-9二三四五六七八九十]杯|[にさんよご]はい|いくらでも/u.test(input)) return say("manyBowls");
    if (/^つけ[麺め]|つけめん/u.test(input)) return say("noodles");
    if (/^(?:北極|ほっきょく|好きだよ|辛いの好き|大好き|うん、好き)/u.test(input)) return say("spice");
    if (/^(?:あげない|だめ|ダメ|いやだ|やだ|拒否)/u.test(input)) return say("noSharing");
    if (/^(?:どうぞ|いいよ|あげる|はい、|いいけど|うん|もちろん|一口|ひとくち|半分こ)/u.test(input)) return say("sharing");
  }
  if (is("berry1")) {
    if (/最初|はじめ|先に|一番に|真っ先/u.test(input)) return say("berryFirst");
    if (/最後|あとで|後で|とっとく|残す/u.test(input)) return say("berryLast");
  }
  if (is("rice0") && /しゃけ|鮭|さけ|こんぶ|昆布|梅|ツナ|たらこ|明太|おかか|塩|高菜/u.test(input)) return say("riceFill");
  if (is("morning0","morning1","morning2") && /眠い|ねむい|布団|ふとん|まだ起き/u.test(input)) return say("stillSleepy");
  if (/^(?:今日[はも]?|さっき|今)?(?:仕事|しごと|お仕事|バイト)(?:だった|でした|終わった|おわった|が終わった|してた|してきた)/u.test(input)) return say("worked");
  if (is("worked")) {
    if (/電車|帰り道|帰るとこ|まだ|帰宅中|いまから|今から/u.test(input)) return say("onWay");
    if (/うん|着いた|帰った|家|おうち|そうだよ/u.test(input)) return say("home");
  }
  if (is("study1") && /(?:答え|たす|ひく|かける|[+=×÷]|何でしょう)/u.test(input)) return say("quiz");
  if (/^(?:就職|転職|進学|復職|入学)(?:が決まった|できた|した)/u.test(input)) return say("nextStep");
  if (/(?:公演|ライブ|チケット|ツアー).*(?:外れた|落選|当たらなかった|行けなかった)/u.test(input)) return say("missed");
  if (is("missed") && input.length < 24 && !originalTopics.some(t => t.match.test(input))) return say("song");
  if (is("song") && /サビ|メロ|歌い出し|歌詞|落ちサビ|イントロ|最後/u.test(input)) return say("songPart");
  if (is("photo0","photo1","photo2","pose") && /変顔|おもしろい顔|変な顔|真顔/u.test(input)) return say("pose");
  if (is("pose","photo0","photo1","photo2") && /やったよ|もう一枚|もう1枚|もう一回|撮れた/u.test(input)) return say("poseAgain");
  if (is("hello0","hello1","return0","return1","home") && /したよ|行ってきた|買った|遊んだ|見つけた|あったよ/u.test(input)) return say("today");
  if (is("retry","today") && /^(?:特にない|なんでもない|何でもない|思いつかない|忘れた)/u.test(input)) return say("noIdeas");
  if (is("retry","today") && /^(?:うん|そう|そうなんだ|そうなの|まあね|それでね)$/u.test(input)) return say("listening");
  return null;
}
