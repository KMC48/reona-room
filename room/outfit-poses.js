async function W(key) {
  const outfit = V[key];
  const [portrait, wave, faces] = await Promise.all([
    q(outfit.portrait), q(outfit.wave), q(FACE_ATLAS)
  ]);
  // A live cheer only lasts as long as the line, so warm its image cache.
  if (key === "stage") q(outfit.stageSmile).catch(() => {});
  return {outfit: key, portrait, wave, faces, retryAfter: {}};
}

function bodyForEmotion(paintings, emotion) {
  if (emotion === "stageSmileClosed") emotion = "stageSmile";
  if (emotion === "wave") return paintings.wave;
  if (emotion !== "shy" && emotion !== "stageSmile") return paintings.portrait;
  if (paintings[emotion]) return paintings[emotion];
  // Load only the selected pose. A late response belongs to its original outfit.
  if (performance.now() >= (paintings.retryAfter[emotion] ?? 0)) {
    paintings.retryAfter[emotion] = Infinity;
    q(V[paintings.outfit][emotion]).then(image => {
      paintings[emotion] = image;
    }, () => {
      paintings.retryAfter[emotion] = performance.now() + 5000;
    });
  }
  return paintings.portrait;
}
