// These tables are filled from the reviewed, UTF-8 source files at build time.
const originalTopics = ORIGINAL_TOPICS.map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));
const expressionReplies = Object.fromEntries(Object.entries(EXPRESSION_LINES)
  .map(([emotion, additions]) => [emotion, [...additions, ..._[emotion]]]));
function memoryLine(line, kind) {
  if (!line.date) return {...line, kind, dateLabel: ""};
  const [year, month, day] = line.date.split("-").map(Number);
  return {...line, kind, dateLabel: `${year}年${month}月${day}日`};
}
function byRecordingDate(a, b) {
  if (!a.date || !b.date) return Number(!a.date) - Number(!b.date);
  return a.date.localeCompare(b.date) || a.source.localeCompare(b.source) || a.start - b.start;
}
const videoLines = VIDEO_LINES.map(line => memoryLine(line, "video"));
const videoLabel = VIDEO_LABEL;
const chekiLines = CHEKI_LINES.map(line => memoryLine(line, "cheki"));
const videoByDate = [...videoLines].sort(byRecordingDate);
const chekiByDate = [...chekiLines].sort(byRecordingDate);
const chekiLabel = CHEKI_LABEL;
// Free-text replies use the same continuous passages as the collection.
const videoCues = videoLines.map(line => ({
  match: new RegExp(line.cue, "u"), line
}));

function quoteReply(line) {
  return {emotion: line.emotion, text: line.text, quote: line};
}

// Visitors see the kind and the scene. Material IDs and timings stay in the source files.
function quoteCaption(line) {
  const label = line.kind === "cheki" ? chekiLabel : videoLabel;
  return label + " · " + line.scene + (line.dateLabel ? "（" + line.dateLabel + "）" : "");
}

function MemoryPicker({kind, current, choose}) {
  const video = kind === "video";
  const title = video ? "動画" : "チェキ";
  const label = title + (current ? "を選ぶ" : "を日付で選ぶ");
  // One source video can have several separately selectable passages.
  const keyOf = line => video ? line.id : line.source;
  const options = (video ? videoByDate : chekiByDate).map(line =>
    (0,r.jsx)("option", {value: keyOf(line), children: [line.dateLabel, line.scene].filter(Boolean).join("　")}, keyOf(line)));
  if (!current) options.unshift((0,r.jsx)("option", {value: "", children: "選んでください"}, "empty"));
  return (0,r.jsxs)("label", {className: "memory-picker", children: [
    (0,r.jsx)("span", {children: label}),
    (0,r.jsx)("select", {"aria-label": label, value: current ? keyOf(current) : "", children: options,
      onChange: event => {
        const choice = event.currentTarget.selectedOptions[0];
        if (choice.value) choose(video ? videoLabel : "チェキ " + choice.value,
          title + " · " + choice.label, video ? choice.value : undefined);
      }})
  ]});
}

function extraRoomReply(message, memory, inMeet, videoId) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  // Explicit requests for a gesture still go through the original gesture routes.
  if (/手を振|手振|照れて|うるうる|泣いて|むくれて|笑って/u.test(normalized)) return null;
  const chekiNumber = /^(?:チェキ)?(C\d{2})$/iu.exec(normalized);
  if (normalized === chekiLabel || chekiNumber) {
    const index = chekiNumber
      ? chekiLines.findIndex(line => line.source === chekiNumber[1].toUpperCase())
      : (memory.nextChekiIndex ?? 0);
    if (index >= 0) {
      memory.nextChekiIndex = (index + 1) % chekiLines.length;
      return quoteReply(chekiLines[index]);
    }
  }
  if (normalized === videoLabel || normalized === "特典会でもらった言葉" || /^(?:動画|ビデオ)の(?:セリフ|せりふ)(?:を?(?:聞かせて|おしえて|教えて))?[。!！]?$/u.test(normalized)) {
    const index = videoId ? videoLines.findIndex(line => line.id === videoId) : (memory.nextVideoIndex ?? 0);
    if (index < 0) return null;
    memory.nextVideoIndex = (index + 1) % videoLines.length;
    return quoteReply(videoLines[index]);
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
