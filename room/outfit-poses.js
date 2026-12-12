async function loadBody(outfit, pose, hairStyle) {
  if (hairStyle !== "short") return q(outfit[pose]);
  const [body, crop] = await Promise.all([q(outfit[pose]), q(outfit.shortHair[pose])]);
  // Poses share the registered full-length painting below the hair and shoulders.
  const {canvas, context} = D(body.width, body.height);
  context.drawImage(body, 0, 0);
  const left = 205, top = 288;
  context.clearRect(left, top, crop.width, crop.height);
  context.drawImage(crop, left, top);
  return canvas;
}

async function W(key, hairStyle) {
  const outfit = V[key];
  const [portrait, wave, faces] = await Promise.all([
    loadBody(outfit, "portrait", hairStyle), loadBody(outfit, "wave", hairStyle), q(FACE_ATLAS)
  ]);
  // A live cheer only lasts as long as the line, so warm its image cache.
  if (key === "stage") {
    q(outfit.stageSmile).catch(() => {});
    if (hairStyle === "short") q(outfit.shortHair.stageSmile).catch(() => {});
  }
  return {outfit: key, hairStyle, portrait, wave, faces, retryAfter: {}};
}

function bodyForEmotion(paintings, emotion) {
  if (emotion === "stageSmileClosed") emotion = "stageSmile";
  if (emotion === "wave") return paintings.wave;
  if (emotion !== "shy" && emotion !== "stageSmile") return paintings.portrait;
  if (paintings[emotion]) return paintings[emotion];
  // Load only the selected pose. A late response belongs to its original outfit.
  if (performance.now() >= (paintings.retryAfter[emotion] ?? 0)) {
    paintings.retryAfter[emotion] = Infinity;
    loadBody(V[paintings.outfit], emotion, paintings.hairStyle).then(image => {
      paintings[emotion] = image;
    }, () => {
      paintings.retryAfter[emotion] = performance.now() + 5000;
    });
  }
  return paintings.portrait;
}
