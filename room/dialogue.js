// These tables are filled from the reviewed, UTF-8 source files at build time.
const originalTopics = ORIGINAL_TOPICS.map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const videoLines = VIDEO_LINES;
const videoLabel = VIDEO_LABEL;
// Free-text replies use the same continuous passages as the collection.
const videoCues = videoLines.map(line => ({
  match: new RegExp(line.cue, "u"), line
}));

function quoteReply(line) {
  return {emotion: line.emotion, text: line.text, quote: line};
}

function sourceTime(seconds) {
  const whole = Math.round(seconds * 10);
  return Math.floor(whole / 600) + ":" + String(Math.floor(whole / 10) % 60).padStart(2, "0") + "." + whole % 10;
}

function quoteCaption(line) {
  return videoLabel + " · " + line.scene + "（" + line.source + " " + sourceTime(line.start) + "–" + sourceTime(line.end) + "）";
}

function extraRoomReply(message, memory, inMeet) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  // Explicit requests for a gesture still go through the original gesture routes.
  if (/手を振|手振|照れて|うるうる|泣いて|むくれて|笑って/u.test(normalized)) return null;
  if (normalized === videoLabel || /^(?:動画|ビデオ)の(?:セリフ|せりふ)(?:を?(?:聞かせて|おしえて|教えて))?[。!！]?$/u.test(normalized)) {
    return quoteReply(chooseCareLine(memory, "video-collection", videoLines));
  }
  const matches = videoCues.filter(({line, match}) => line.scene === normalized || match.test(normalized)).map(cue => cue.line);
  if (matches.length) {
    return quoteReply(chooseCareLine(memory, "quote-" + matches.map(line => line.id).join("/"), matches));
  }
  if (inMeet) {
    const meetReply = meetTopicReply(normalized);
    if (meetReply) return meetReply;
  }
  const topic = originalTopics.find(item => item.match.test(normalized));
  if (!topic) return null;
  return {emotion: topic.emotion, text: chooseCareLine(memory, "daily-" + topic.id, topic.lines)};
}
