// These tables are filled from the reviewed, UTF-8 source files at build time.
const originalTopics = ORIGINAL_TOPICS.map(topic => ({...topic, match: new RegExp(topic.pattern, "u")}));

function extraRoomReply(message, memory) {
  const normalized = message.normalize("NFKC").replace(/\s+/gu, "");
  // Explicit requests for a gesture still go through the original gesture routes.
  if (/手を振|手振|照れて|うるうる|泣いて|むくれて|笑って/u.test(normalized)) return null;
  const topic = originalTopics.find(item => item.match.test(normalized));
  if (!topic) return null;
  return {emotion: topic.emotion, text: chooseCareLine(memory, "daily-" + topic.id, topic.lines)};
}
