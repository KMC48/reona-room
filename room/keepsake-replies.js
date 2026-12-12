// Offer one real archive entry only on a match. Never pass off someone
// else's cheki as the visitor's own or interrupt a reply with autoplay.
const linkedMemories = [
  [/TIF|ティフ|東京アイドルフェスティバル/iu, "cheki-72"],
  [/バーチャルれおな|ばーちゃるれおな/u, "cheki-34"],
  [/ガッツポーズ/u, "cheki-20"],
  [/ダブルピース/u, "cheki-62"],
  [/変顔/u, "cheki-64"],
  [/名古屋/u, "cheki-15"],
  [/関係者席/u, "memory-v11"],
  [/卒業|引退/u, "cheki-69"],
  [/新年|年明け/u, "cheki-60"],
  [/生誕祭/u, "cheki-65"],
  [/誕生日/u, "cheki-07"],
  [/会えなかった|久しぶりに会/u, "memory-v10"],
  [/試験|勉強|受験/u, "memory-v06"],
  [/夏フェス|夏のライブ/u, "cheki-40"],
  [/ずっと応援|昔から|何年も通/u, "cheki-76"]
];
function suggestedKeepsake(memory) {
  if (!memory.momentText || memory.support || memory.momentPaused ||
      !["reflect", "continue"].includes(memory.momentPrompt)) return null;
  const setting = [memory.details?.place, memory.momentText].filter(Boolean).join("、");
  const link = linkedMemories.find(([pattern]) => pattern.test(setting));
  return link && (chekiLines.find(line => line.id === link[1]) || videoLines.find(line => line.id === link[1]));
}

// Follow an actual quote with a clearly credited, original line.
// A quote button, expression change or new conversation replaces the previous cue.
function followKeepsake(input, memory) {
  const last = memory.lastTurn;
  const say = key => continuation(memory, key);
  const is = (...ids) => ids.includes(last);
  const quoted = last?.startsWith("cheki-") || last?.startsWith("memory-");
  if (/(?:バーチャル|ばーちゃる)れおな.*(?:できた|作った|つくった|完成した)/u.test(input)) return say("virtual");
  if (is("cheki-34","virtualPlan")) {
    if (/まだ|これから|作ってる|つくってる|作るよ|つくるよ/u.test(input)) return say("virtualPlan");
    if (/作った|つくった|出来た|できた|完成|作れた|つくれた/u.test(input)) return say("virtual");
  }
  if (is("virtual","virtualTime","virtualYes","virtualCraft","virtualVoice")) {
    if (/声|音声|しゃべり|喋り|読み上げ/u.test(input)) return say("virtualVoice");
    if (/時間|かかった|かけた|大変|年か|か月|日間|苦労|頑張った/u.test(input) && !is("virtualTime")) return say("virtualTime");
    if (is("virtual") && /そう|うん|もちろん|わかった|だよ|れおなだ/u.test(input)) return say("virtualYes");
    if (/髪|表情|衣装|会話|顔|動き|口|ポーズ|プログラム|全部|ぜんぶ|そっくり|似てる|っぽい|頑張った|がんばった|うん/u.test(input)) return say("virtualCraft");
    if (/どういたしまして|ありがとう|ありがとね|よかった/u.test(input)) return say("gratitude");
  }
  if (!quoted) return null;
  if (is("cheki-78","cheki-82","cheki-14","memory-v06-b","memory-v06")) {
    if (/まだ|これから|勉強中|結果待ち|試験前/u.test(input)) return say("studyLater");
    if (/受かった|合格した|書けた|終わったよ|提出した/u.test(input)) return say("study");
    if (/やってみる|がんばる|頑張る/u.test(input)) return say("cheerBack");
  }
  if (is("cheki-20","cheki-04","cheki-11","cheki-32","cheki-38","cheki-64","cheki-30") &&
      /変顔|なんの|何の|ポーズ|真顔|顔して|もう一回|もう1回|撮ろ/u.test(input)) return say("pose");
  if (is("memory-v04","memory-v03","memory-v01","cheki-61","cheki-75","cheki-22") &&
      /^(?:わたし|私|僕|ぼく|俺|おれ|こっち|れおな(?:ちゃん)?)?(?:も|が|のこと|は|こそ)?(?:ずっと|ほんとに|本当に|普通に|一番|いちばん|もっと|大|超)*(?:好き|すき|推してる|推しだよ)/u.test(input)) return say("fanLove");
  if (is("memory-v11","memory-v10","cheki-76","cheki-81","cheki-69","cheki-72") &&
      /長かった|あっという間|あっというま|[0-9一二三四五六七八九十]年|早いね|懐かし|なつかし/u.test(input)) return say("longTime");
  if (is("cheki-60","cheki-83","cheki-65","memory-v06-b","memory-v10","cheki-79") &&
      /約束|行くよ|いくよ|行きたい|もちろん|会いに行く|応援するよ/u.test(input)) return say("promise");
  if (/^(?:いや|いえ|ううん|うん|こちらこそ|こっちこそ|こっちも|僕も|私も|ずっと|いつも|、)*(?:ありがと|有難う|感謝してる)/u.test(input) ||
      /^(?:こちらこそ|こっちこそ)$/u.test(input)) return say("gratitude");
  if (/^(?:あはは|ふふ|ははは|うける|おもしろい|面白い|笑った|笑っちゃった)/u.test(input)) return say("archiveLaugh");
  if (/^(?:そうだね|懐かしい|なつかしい|覚えてる|覚えてるよ|あの日のこと覚えてる)(?:ね|なあ|よ)?$/u.test(input)) return say("reflect");
  return null;
}

function momentDetails(text) {
  const seat = text.replace(/横浜アリーナ/gu, "").match(/(?:[一二三四五六七八九十0-9]+階(?:席)?|アリーナ|スタンド|上手(?!に|だ|く)|下手(?!に|だ|く)|最前(?:列)?|最後列|後方)(?:の|で|、)?(?:いちばん|一番)?(?:前(?:の方)?|後ろ(?:の方)?|後方|真ん中|右(?:側)?|左(?:側)?|[一二三四五六七八九十0-9]+列目)?/u);
  const place = text.match(/(?:日本)?武道館|横浜アリーナ|東京ドーム|中野サンプラザ|野音|豊洲PIT|TIF|名古屋|大阪|福岡|札幌|仙台|渋谷|新宿|赤坂|幕張メッセ/u);
  const item = text.match(keepsakeDetail);
  const detail = {};
  if (seat) detail.seat = seat[0].replace(/[での、]$/u, "");
  if (place) detail.place = place[0];
  if (item) detail.item = item[0];
  if (/帰り(?:の電車|道|に).*(?:泣|涙)/u.test(text)) detail.feeling = "帰りに涙が出た";
  else if (/さみし|寂し|泣いた|泣いちゃ|切な|せつな/u.test(text)) detail.feeling = "さみしかった";
  else if (/うれしかった|嬉しかった|楽しかった|たのしかった/u.test(text)) detail.feeling = "うれしかった";
  return detail;
}

function rememberMore(input, memory) {
  if (!memory.momentText || memory.momentPaused) return null;
  const details = memory.details || {};
  const question = /覚えて|おぼえて|なんだっけ|何だっけ|だっけ|話したっけ|教えて|[?？]/u.test(input);
  if (question) {
    const recall = /座って|何階|どの席|席は|どの辺|何列|どこから/u.test(input) ? details.seat :
      /どこ|会場|場所/u.test(input) ? details.place :
      /何色|振って|振った|持って|持ってた/u.test(input) ? details.item :
      /気持ち|どんな感じ|帰りは/u.test(input) ? details.feeling : null;
    return recall ? memoryResponse("detail", recall) : null;
  }
  if (!["reflect","continue"].includes(memory.momentPrompt)) return null;
  const extra = momentDetails(input);
  if (memory.lastTurn === "liveSeat" && /^(?:赤|青|白|緑|黄色|紫|オレンジ|ピンク|水色)(?:色)?(?:だった|だよ|だね|だっけ)?[!。]*$/u.test(input)) {
    extra.item = input.replace(/(?:だった|だよ|だね|だっけ)?[!。]*$/u, "") + "の光";
  }
  const say = key => continuation(memory, key);
  if (/訂正|じゃなくて|違って/u.test(input)) {
    Object.assign(extra, momentDetails(input.split(/じゃなくて|訂正|違って/u).pop()));
  }
  if (!Object.keys(extra).length) return null;
  memory.details = {...details, ...extra};
  memory.momentPrompt = "continue";
  if (extra.feeling) {
    if (/電車/u.test(input) && /泣|涙/u.test(input) && /嬉し|楽し|うれし|たのし/u.test(input)) return say("cryTrain");
    if (/嬉し|楽し|うれし|たのし/u.test(input) && /泣|寂し|涙|さみし/u.test(input)) return say("bittersweet");
    return say(extra.feeling === "うれしかった" ? "treasure" : "sadAfter");
  }
  if (extra.seat && /後ろ|後方|最後列/u.test(extra.seat) && !memory.details.item && /ペンライト|サイリウム/u.test(memory.momentText)) return say("liveSeat");
  const phrase = extra.seat || extra.place || extra.item;
  const scene = [memory.details.place, memory.details.seat, memory.details.item].filter(part =>
    part && part !== phrase && !phrase.includes(part)).join("、");
  return memoryResponse(scene ? "scene" : "lookingForward", scene ? scene + "、" + phrase : phrase);
}
