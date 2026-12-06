// Observe the actual animation patch before the renderer places it on the body.
async () => {
  const x = 836, y = 543, width = 23, height = 39;
  const rest = new Image();
  rest.src = new URL("wardrobe/maid-wave.webp", document.baseURI);
  await rest.decode();
  const reference = document.createElement("canvas").getContext("2d");
  reference.drawImage(rest, x, y, width, height, 0, 0, width, height);
  const original = reference.getImageData(0, 0, width, height).data;
  const cloth = (data, i) => data[i + 3] > 235 && Math.abs(data[i] - data[i + 2]) < 6;
  const stats = window.maidRuffleCheck = { frames: 0, worstMean: 0 };
  const prototype = CanvasRenderingContext2D.prototype;
  const drawImage = prototype.drawImage;
  prototype.drawImage = function (image, ...position) {
    const result = drawImage.call(this, image, ...position);
    if (this.canvas.width !== 1024 || this.canvas.height !== 3302 ||
        position.length !== 2 || position[0] !== 772 || position[1] !== 420) return result;
    const pixels = image.getContext("2d").getImageData(x - 772, y - 420, width, height).data;
    let samples = 0, difference = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      if (!cloth(original, i) || !cloth(pixels, i)) continue;
      samples++;
      difference += Math.abs(original[i + 1] - pixels[i + 1]);
    }
    if (samples > 40) stats.worstMean = Math.max(stats.worstMean, difference / samples);
    if (++stats.frames === 36) prototype.drawImage = drawImage;
    return result;
  };
}
