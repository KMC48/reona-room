// Lift the lower lid with her cheek. Sample the existing painting so each smile
// keeps the original lashes, iris, catchlights and skin palette of this pose.
function openSmileEyes(portrait, lift) {
  return shyEyeBounds.map(curve => {
    const left = Math.floor(curve[0][0]) - 2;
    const right = Math.ceil(curve[curve.length - 1][0]) + 2;
    const top = Math.floor(Math.min(...curve.map(point => point[1]))) - 4;
    const bottom = Math.ceil(Math.max(...curve.map(point => point[2]))) + 21;
    const width = right - left, height = bottom - top;
    const patch = D(width, height);
    const ctx = patch.context;
    ctx.drawImage(portrait, left, top, width, height, 0, 0, width, height);
    const pixels = ctx.getImageData(0, 0, width, height);
    const original = pixels.data.slice();
    for (let x = left + 3; x <= right - 3; x++) {
      const [upper, lower] = shyLidEdges(curve, x);
      const u = (x - curve[0][0]) / (curve[curve.length - 1][0] - curve[0][0]);
      const rise = Math.min((lower - upper) * .24, lift * Math.sin(Math.PI * u));
      const lid = lower - rise;
      const first = Math.max(upper + 1, lid - 15);
      for (let y = Math.ceil(first); y < lower + 17; y++) {
        const shift = rise * H(first, lid, y) * (1 - H(lid, lower + 17, y));
        const source = y - top + shift;
        const row = Math.floor(source), mix = source - row;
        const output = 4 * ((y - top) * width + x - left);
        const input = 4 * (row * width + x - left);
        for (let channel = 0; channel < 3; channel++) {
          pixels.data[output + channel] = original[input + channel] * (1 - mix)
            + original[input + 4 * width + channel] * mix;
        }
      }
    }
    ctx.putImageData(pixels, 0, 0);
    return {tile: patch.canvas, x: left - L.x, y: top - L.y};
  });
}
