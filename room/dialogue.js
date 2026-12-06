// These tables are filled from the reviewed, UTF-8 source files at build time.
const originalTopics = ORIGINAL_TOPICS.map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const videoLines = VIDEO_LINES;
const videoLabel = VIDEO_LABEL;
const videoById = new Map(videoLines.map(line => [line.id, line]));

// A direct request can visit the entire collection. In free text, use only
// utterances that make sense as a reply to this particular invitation or remark.
const videoCues = [
  [/会いに(?:来た|きた)|会いに来ました/u, ["welcome", "happy"]],
  [/また(?:遊びに|会いに)(?:行く|来る|くる)|また遊びに来てもいい/u, ["visit"]],
  [/ずっと応援してる|いつも応援してる|これからも応援する/u, ["thanks", "thank-you"]],
  [/一言で気合|気合[を]?入れて|気合い[を]?入れて/u, ["encourage", "cheer"]],
  [/試験行ってくる|仕事行ってくる/u, ["bye", "cheer"]],
  [/毎日コツコツ|毎日こつこつ/u, ["praise", "like-that"]],
  [/どのくらい好き|どれくらい好き/u, ["like"]],
  [/れおなのこと(?:が)?好き|れおなちゃんのこと(?:が)?好き/u, ["ask-like"]],
  [/プレゼントどうぞ|お菓子どうぞ|ひと口どうぞ/u, ["okay", "thank-you"]],
  [/春の花粉|花粉がすごい|花粉すごい/u, ["pollen"]],
  [/プリンが消えた|最後のプリン食べちゃった/u, ["serious"]]
];

function quoteReply(line) {
  const id = line.id.slice("recorded-".length);
  const emotion = ["welcome", "visit", "bye"].includes(id) ? "wave"
    : ["like", "like-that", "ask-like"].includes(id) ? "shy"
    : ["understand", "pollen", "serious", "okay"].includes(id) ? "neutral" : "happy";
  return {emotion, text: line.text, quote: line};
}

function sourceTime(seconds) {
  const whole = Math.round(seconds * 10);
  return Math.floor(whole / 600) + ":" + String(Math.floor(whole / 10) % 60).padStart(2, "0") + "." + whole % 10;
}

function quoteCaption(line) {
  return videoLabel + " · " + line.source + " " + sourceTime(line.start) + "–" + sourceTime(line.end);
}

function extraRoomReply(message, memory) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  // Explicit requests for a gesture still go through the original gesture routes.
  if (/手を振|手振|照れて|うるうる|泣いて|むくれて|笑って/u.test(normalized)) return null;
  if (normalized === videoLabel || /^(?:動画|ビデオ)の(?:セリフ|せりふ)(?:を?(?:聞かせて|おしえて|教えて))?[。!！]?$/u.test(normalized)) {
    return quoteReply(chooseCareLine(memory, "video-collection", videoLines));
  }
  const cue = videoCues.find(([match]) => match.test(normalized));
  if (cue) {
    const ids = cue[1];
    return quoteReply(videoById.get("recorded-" + chooseCareLine(memory, "quoted-" + ids[0], ids)));
  }
  const topic = originalTopics.find(item => item.match.test(normalized));
  if (!topic) return null;
  return {emotion: topic.emotion, text: chooseCareLine(memory, "daily-" + topic.id, topic.lines)};
}
