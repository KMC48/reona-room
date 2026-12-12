const memoryLines = MEMORY_LINES;

// Only the fixed response goes to the audio player. Even on replay, the
// visitor's words are a separate, display-only part of the message.
function memoryResponse(key, excerpt) {
  return {emotion: "neutral", text: memoryLines[key], excerpt};
}
const keepsakeDetail = /(?:赤い|青い|白い|黒い|黄色い|緑の|赤の|青の|紫の|水色の|ピンクの|オレンジの|真っ赤な|真っ白な|おそろいの|お揃いの|手作りの)(?:ペンライト|サイリウム|タオル|花束|リボン|手紙|衣装|マフラー|Tシャツ|ワンピース|チェキ)/u;

// A short memory keeps its setting and action. For a long account, take a
// contiguous passage from the visitor's own words, around the scene if possible.
function momentExcerpt(message) {
  const words = message.trim().replace(/\s+/gu, " ").replace(/[。！？!?]+$/u, "");
  const scene = words.replace(/^(?:私|僕|わたし|ぼく)の思い出(?:は|って)[、：: ]*/u, "")
    .replace(/(?:のが|のは|ことが|ことは)(?:一番の|いちばんの)?思い出(?:です|だよ|かな)?$/u, "")
    .trim() || words;
  if (Array.from(scene).length <= 40) return scene;
  const sentences = scene.split(/[。！？!?]/u).map(s => s.trim()).filter(Boolean);
  const passage = sentences.find(s => keepsakeDetail.test(s)) ||
    sentences.find(s => /特典会|握手会|ライブ|チェキ|手紙|公演|写真/u.test(s)) || sentences[0] || scene;
  if (Array.from(passage).length <= 40) return passage;
  const clauses = passage.split("、");
  const clause = clauses.find(s => keepsakeDetail.test(s)) ||
    clauses.find(s => /撮った|くれた|歌った|渡した|会えた|振った|もらった/u.test(s)) || passage;
  const characters = Array.from(clause);
  if (characters.length <= 40) return clause;
  const detail = clause.match(keepsakeDetail);
  const anchor = detail ? Array.from(clause.slice(0, detail.index)).length : 0;
  const start = Math.min(Math.max(0, anchor - 5), characters.length - 38);
  return (start ? "…" : "") + characters.slice(start, start + 38).join("") +
    (start + 38 < characters.length ? "…" : "");
}

function personalMemoryReply(message, memory) {
  const text = message.normalize("NFKC").replace(/\s+/gu, "");
  const plain = text.replace(/[。!！?？…〜ー]+$/u, "");
  const fixed = key => ({emotion: "neutral", text: memoryLines[key]});
  const lonely = /(?:寂し|淋し|さみし|さびし|恋し)(?!く(?:は)?ない)|会いたくな(?:る|った)|また会いたい/u.test(text);
  const invite = /^(?:(?:あの|自分の|私の|僕の|わたしの|ぼくの)?思い出(?:の話)?(?:を)?(?:ひとつ|一つ|1つ)?(?:だけ)?(?:話したい|話すね|話していい|聞いて(?:ほしい)?|きいて)|思い出をひとつ)$/u.test(plain);
  const recall = /(?:さっき|さきほど)(?:の|話した|伝えた)(?:話|思い出|こと)|(?:私|僕|わたし|ぼく)の思い出(?:を)?(?:覚えて|思い出して|聞かせて)|(?:思い出|あの話)(?:の)?(?:続き|つづき)|何(?:を)?(?:話した|覚えてる)/u.test(plain);
  if (/^(?:さっきの(?:話|思い出)|この(?:話|思い出)|(?:私の)?思い出)(?:は|を)?忘れて(?:ほしい)?$/u.test(plain)) {
    delete memory.momentText;
    delete memory.details;
    delete memory.momentPrompt;
    memory.momentPaused = true;
    return fixed("pass");
  }
  if (invite || (recall && !memory.momentText)) {
    memory.momentPaused = false;
    memory.momentPrompt = "tell";
    return fixed("invite");
  }
  if (/^(?:(?:今日|今回|今)(?:は)?|思い出(?:は|を))?(?:ちょっと聞いて|話すだけ(?:でいい)?|ただ(?:話したい|聞いて(?:ほしい)?)|聞いて(?:ほしい|欲しい)だけ)$/u.test(plain)) {
    memory.momentPaused = true;
    memory.momentPrompt = "listen";
    return fixed("listen");
  }
  if (/(?:思い出|その話|あの話)(?:の話)?(?:は|を)?(?:今は)?(?:話したくない|やめたい|したくない|出さないで|触れないで)|^(?:今は(?:いい|やめとく)|パス|また今度|話したくない|言いたくない|話題を変えたい|別の話にしよう)$/u.test(plain)) {
    memory.momentPaused = true;
    delete memory.momentPrompt;
    return fixed("pass");
  }

  // Don't echo a frightening incident as an invitation to relive it.
  if (/(?:暴行|暴力)(?:を)?(?:受け|され|振るわれ|ふるわれ)|(?:襲われ|殴られ|おそわれ|なぐられ)(?:た|そうになった)|(?:怖い|こわい)思いをした/u.test(plain)) {
    delete memory.momentPrompt;
    return memoryResponse("gentle", "");
  }
  const school = /(?:小学校|中学校|高校|大学院?|専門学校|学校|中学|高校生活)(?:を|の)?(?:無事に)?卒業/u.test(text);
  if (school && !lonely && /卒業(?:した|しました|できた|したよ)/u.test(text)) {
    if (!memory.momentPaused) memory.momentPrompt = "tell";
    return {emotion: "happy", text: memoryLines.school};
  }
  const departure = /推し(?:ロス|ろす|を失|に(?:もう)?会えな)|(?:推し|れおな|玲緒菜)(?:ちゃん)?(?:が|の)?(?:卒業|引退|活動終了)|(?:引退|卒業|活動終了|解散|会えなく|会えない|会えなくな)/u;
  const missesArtist = !school && departure.test(text) &&
    (lonely || /推し(?:ロス|ろす|を失)|(?:推し|れおな|玲緒菜)(?:ちゃん)?(?:が|の)?(?:引退した|卒業した|活動終了した)(?:んだ|よ|んだよ)?[。!！…]*$/u.test(text));
  const knownMoment = memory.momentText;
  const missingAgain = /^(?:(?:今日は|今も|また|少し|まだ|ちょっと|なんだか|なんか|やっぱり)[、。]?)*(?:(?:寂し|淋し|さみし|さびし)(?!く(?:は)?ない)|会いたくな(?:る|った)|会いたい)/u.test(plain);
  if (knownMoment && (recall || (!memory.momentPaused && (missingAgain || missesArtist)))) {
    memory.momentPaused = false;
    memory.momentPrompt = "reflect";
    const details = memory.details || {};
    if (details.feeling || details.seat) {
      const scene = [details.place, details.seat, details.item].filter(Boolean).join("、");
      const detail = scene || knownMoment;
      return memoryResponse("stay", details.feeling && !detail.includes(details.feeling)
        ? detail + "、" + details.feeling : detail);
    }
    const reminder = knownMoment.split("、").find(part => keepsakeDetail.test(part) && part.length >= 10) || knownMoment;
    return memoryResponse(chooseCareLine(memory, "moment-recall", ["again", "together"]), reminder);
  }
  if (missesArtist && !memory.momentPaused) {
    memory.momentPrompt = "tell";
    return fixed("loss");
  }
  if (knownMoment && !memory.momentPaused && memory.momentPrompt !== "tell") {
    const more = rememberMore(text, memory);
    if (more) return more;
  }

  // Buttons, explicit requests and ordinary topic changes still use the
  // existing routes. A story can itself contain a topic such as ペンライト.
  const pastAction = /撮った|撮れた|写った|写って|振った|もらった|くれた|渡した|会えた|見た|見えた|聴いた|聞いた|行った|歌った|言われた|笑った|泣いた|買った|覚えてる/u.test(text);
  const pastScene = /ライブ|ライヴ|特典会|握手会|チェキ会|公演|会場|チェキ|写真|ファンレター|ペンライト|サイリウム/u.test(text) &&
    (pastAction || text.includes("思い出"));
  const volunteered = /(?:のが|ことが|が私の|が僕の|がわたしの|がぼくの)(?:いちばんの|一番の)?思い出|^(?:私|僕|わたし|ぼく)の思い出(?:は|って)/u.test(text);
  const archive = /^(?:特典会でもらった言葉|動画メッセージ|チェキメッセージ|(?:チェキ)?C\d{2})$/iu.test(plain)
    || videoCues.some(cue => cue.line.scene === plain)
    || (!volunteered && !(memory.momentPrompt === "tell" && (pastAction || pastScene)) &&
        videoCues.some(cue => cue.match.test(plain)));
  const command = /^(?:手を振って|笑って|照れて|応援して|うるうる|むくれて|泣いて|おやすみ|ありがとう|アンコール|(?:話を)?聞いて|ちょっと不安)$/u.test(plain);
  const overwhelmed = /もう(?:限界|無理|むり|嫌|いや)|何もかも(?:嫌|いや)|心が折れ|誰にも必要とされてな/u.test(text);
  if (archive || command || overwhelmed) {
    delete memory.momentPrompt;
    return null;
  }
  const daily = originalTopics.some(topic => topic.match.test(text)) || careTopics.some(topic => topic.match.test(text));
  const answeringInvitation = memory.momentPrompt === "tell" && !/[?？]/u.test(text) &&
    (keepsakeDetail.test(text) || /(?:初めて|はじめて|あの日|あのとき|あの時|一緒に|いっしょに).+(?:た|だ)|(?:た|だ)(?:こと|とき|日のこと)[。！!…]*$/u.test(text));
  if (daily && !pastScene && !volunteered && !answeringInvitation) {
    delete memory.momentPrompt;
    return null;
  }
  if (memory.momentPrompt === "tell" && /^(?:ない|ないよ|わからない|分からない|浮かばない|思いつかない|思い出せない|まだ|うん|はい)$/u.test(plain)) {
    delete memory.momentPrompt;
    return fixed("pass");
  }
  if (!memory.momentPaused && (memory.momentPrompt === "tell" || volunteered || (!knownMoment && pastScene))) {
    if (!/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(message)) return fixed("invite");
    const excerpt = momentExcerpt(message);
    memory.momentText = excerpt;
    memory.details = momentDetails(text);
    memory.momentPrompt = "reflect";
    const photographed = /(?:写真|チェキ).{0,14}(?:撮った|撮れた|撮ってもらった)|(?:撮った|撮れた)(?:写真|チェキ)/u.test(text);
    return memoryResponse(photographed ? "photo" : "prompt", excerpt);
  }
  if (["reflect", "continue"].includes(memory.momentPrompt) && knownMoment) {
    delete memory.momentPrompt;
    if (/笑ってた|変顔だった|ピースしてた|真顔だった/u.test(text) && /チェキ|写真/u.test(knownMoment)) return continuation(memory,"poseAgain");
    if (/そのチェキ|その写真|見返し|見返す|部屋に飾|大事にし/u.test(text) && /チェキ|写真/u.test(knownMoment)) return continuation(memory,"memoryPhoto");
    if (/ただ聞いて|聞くだけ|黙って|言葉にならない/u.test(text)) return continuation(memory,"quiet");
    if (/[？?]/u.test(text) || /作った|できた|ショート|ロング|バーチャル/u.test(text)) return null;
    return fixed("acknowledge");
  }
  if (memory.momentPrompt === "listen" && /^(?:うん|はい|えっと|それでね|そうなの|あのね)[。!…]*$/u.test(plain)) {
    return continuation(memory, "listening");
  }
  if (memory.momentPrompt === "listen") {
    return {emotion: "neutral", text: chooseCareLine(memory, "moment-listen", [memoryLines.keepListening, memoryLines.acknowledge])};
  }
  return null;
}
