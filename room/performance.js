// Per-frame hints from the local audio alignment. Native reading keeps the
// existing text/volume timing when there is no recording or playback stalls.
const vowelsForSpeech = {
  a: [1.06, 0], i: [.71, 2], u: [.69, -3],
  e: [.90, 1.5], o: [.96, -2], n: [.28, 0], "-": [1, 0]
};

function articulation(clock) {
  const track = clock?.vowels, player = clock?.media;
  if (!track || !player || player.paused || player.ended || player.readyState < 2) return vowelsForSpeech["-"];
  const frame = player.currentTime / .04;
  const start = Math.floor(frame);
  const from = vowelsForSpeech[track[start]] || vowelsForSpeech["-"];
  const to = vowelsForSpeech[track[start + 1]] || vowelsForSpeech["-"];
  const f = frame - start;
  return [from[0] + (to[0] - from[0]) * f, from[1] + (to[1] - from[1]) * f];
}

// Keep the border of each painted mouth patch fixed and preserve teeth,
// shadows and lip outlines. The original tiles are shared and never modified.
const mouthWidths = new WeakMap();
function articulateMouth(frame, step) {
  if (!step) return frame;
  let variants = mouthWidths.get(frame.tile);
  if (!variants) { variants = new Map(); mouthWidths.set(frame.tile, variants); }
  if (variants.has(step)) return variants.get(step);
  const {width, height} = frame.tile;
  const result = D(width, height);
  const ctx = result.context;
  ctx.drawImage(frame.tile, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height);
  const src = pixels.data.slice();
  const mid = 535 - L.x - frame.x;
  const size = width / 2;
  for (let x = 2; x < width - 2; x++) {
    const edge = 1 - H(.61, .97, Math.abs(x - mid) / size);
    const dx = (mid - x) * .026 * step * edge;
    if (!dx) continue;
    for (let y = 1; y < height - 1; y++) {
      const sx = x + dx * (1 - H(.45, .94, Math.abs(2 * y / height - 1)));
      const i = Math.floor(sx), off = 4 * (y * width + i);
      for (let c = 0; c < 4; c++) {
        pixels.data[4 * (y * width + x) + c] = src[off + c] + (src[off + c + 4] - src[off + c]) * (sx - i);
      }
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const variant = {...frame, tile:result.canvas};
  variants.set(step, variant);
  return variant;
}

function reactionLook(t) {
  return Math.round(5 * H(.03, .36, t) * (1 - H(.90, 1.59, t)));
}

// Short responses resolve back to the pointer pose. With long speech the
// head follows the phrase envelope instead of bobbing with each syllable.
function phraseGesture(pose, emotion, t, energy) {
  pose.lift = 0;
  if (pose.reduced) return;
  const beat = (start, apex, end) => H(start, apex, t) * (1 - H(apex, end, t));
  const down = beat(.04, .34, .84), answer = beat(.46, .7, 1.18);
  pose.nod += 1.9 * energy;
  if (emotion === "shy") {
    const glance = beat(0, .51, 1.67);
    pose.turn -= 5.2 * glance;
    pose.headRoll -= .022 * glance;
    pose.nod += 5 * glance - 1.6 * beat(1.18, 1.53, 1.92);
    pose.hair += 2 * beat(.29, .71, 1.90);
  } else if (emotion === "stageSmile" || emotion === "stageSmileClosed") {
    pose.lift = 6.5 * down + 4.5 * answer;
    pose.nod -= 3 * down + 1.4 * answer;
    pose.headRoll += .012 * beat(.02, .48, 1.12);
  } else if (emotion === "wave") {
    pose.headRoll += .021 * beat(.08, .42, 1.3);
    pose.angles[1] *= 1 + .22 * beat(.04, .54, 1.42);
  } else if (emotion === "cry") {
    pose.nod += 4 * beat(.03, .76, 1.85);
    pose.breath *= .72;
  } else if (emotion === "happy" || emotion === "happyTeeth") {
    pose.nod += 3.5 * down + 2 * answer;
    pose.headRoll += .018 * beat(.1, .48, 1.2);
  } else if (emotion === "angry") {
    pose.turn += 4.8 * down - 2 * answer;
    pose.headRoll -= .017 * down;
  } else {
    pose.nod += 3.8 * down;
  }
}

function sleeveLift(x, y) {
  const side = Math.abs(x - 527);
  return H(84, 186, side) * (1 - H(278, 392, side)) * H(275, 402, y) * (1 - H(565, 866, y));
}
