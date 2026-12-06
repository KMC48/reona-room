// The white ruffle shows through the gap between the thumb and index finger.
// At each painted edge, put skin on the rotating hand and fabric on the fixed shoulder.
function splitMaidRufflePixel(hand, shoulder, i, distanceFromPalm, sleeve) {
  const warmth = hand[i] - hand[i + 2];
  const nearHand = z(-6, -3, distanceFromPalm);
  const skin = nearHand * z(5, 43, warmth);
  const uncover = nearHand * z(3, 22, warmth);
  const paintAlpha = hand[i + 3];
  hand[i + 3] = Math.round(paintAlpha * skin);
  if (uncover > 0 && paintAlpha > 4) sleeve.extend(i);

  const visibleSleeve = (1 - uncover) * paintAlpha;
  const hiddenSleeve = uncover * shoulder[i + 3];
  const alpha = visibleSleeve + hiddenSleeve;
  if (visibleSleeve > 0) {
    for (let channel = 0; channel < 3; channel++) {
      shoulder[i + channel] = (hand[i + channel] * visibleSleeve + shoulder[i + channel] * hiddenSleeve) / alpha;
    }
  }
  shoulder[i + 3] = Math.round(alpha);
}

// Continue the shading of the waving pose into the narrow strips uncovered by
// the hand. Sample along the top hem near the thumb and along the underside at
// the wrist. The registered resting sleeve fills the fully occluded interior.
function maidSleeveSampler(paint, shoulder) {
  const {x, y, width, height} = waveBox;
  const top = [[772,551],[785,547.5],[800,544.5],[813,543],[827,542.6],
    [841,544],[850,546],[856,548],[861,551],[865,555],[869,563],[873,578],[878,603]];
  const hem = new Float32Array(width);
  let segment = 0;
  for (let col = 0; col < width; col++) {
    while (segment < top.length - 2 && x + col > top[segment + 1][0]) segment++;
    const [ax, ay] = top[segment], [bx, by] = top[segment + 1];
    hem[col] = ay + Math.min(1, (x + col - ax) / (bx - ax)) * (by - ay);
  }
  // Soft confidence keeps a WebP edge pixel from making a whole scan line
  // switch abruptly between skin, cloth and open background.
  const confidence = i => (1 - z(2, 17, paint[i] - paint[i + 2]) * z(2, 24, paint[i + 3]));
  return {extend(i) {
    const col = (i / 4) % width, row = Math.floor(i / (4 * width));
    if (row + y < 523 || row + y > 675 || col + x > 890) return;
    const underside = z(578,635,row + y);
    const prior = 0.000003;
    let weight = prior, alpha = prior * shoulder[i+3];
    let red = alpha * shoulder[i], green = alpha * shoulder[i+1], blue = alpha * shoulder[i+2];
    for (const direction of [-1, 1]) {
      for (let distance = 1; distance <= 24; distance++) {
        const dx = distance * direction, at = col + dx;
        if (at < 0 || at >= width) break;
        const originY = row + (1 - underside) * (hem[at] - hem[col]) - underside * dx * 1.85;
        const sy = Math.floor(originY);
        if (sy < 0 || sy + 1 >= height) continue;
        const a = (sy * width + at) * 4, b = a + 4 * width;
        const falloff = (1 - distance / 25) / (distance * distance);
        const w = falloff * falloff, fraction = originY - sy;
        const first = w * (1 - fraction) * confidence(a), second = w * fraction * confidence(b);
        const wa = first * paint[a+3], wb = second * paint[b+3];
        weight += first + second;
        alpha += wa + wb;
        red += wa * paint[a] + wb * paint[b];
        green += wa * paint[a+1] + wb * paint[b+1];
        blue += wa * paint[a+2] + wb * paint[b+2];
      }
    }
    shoulder[i+3] = Math.round(alpha / weight);
    if (alpha > 0) {
      shoulder[i] = red / alpha;
      shoulder[i+1] = green / alpha;
      shoulder[i+2] = blue / alpha;
    }
  }};
}
