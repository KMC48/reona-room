function frameChristmasLive(stage) {
  const portrait = stage.querySelector(".portrait-window");
  const expanded = stage.closest(".room").classList.contains("room-focus");
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    // Coordinates on a 900 × 675 copy of the photo. Its projected face is at x=358.
    const scale = Math.max(w / 900, h / 675);
    const photoW = 900 * scale, photoH = 675 * scale;
    const body = portrait.getBoundingClientRect();
    let x, y;
    if (body.width < w * .65) {
      // In the short landscape layout the character occupies the left column.
      x = 0;
      y = (h - photoH) * .34;
    } else if (w < h * .84) {
      // Show the right-hand end of the ribbon beside the shoulder on narrow stages.
      const tall = w < h * .60;
      const target = tall ? .71 : .755;
      x = Math.max(w - photoW, Math.min(0, w * target - 358 * scale));
      y = tall ? 0 : -70 * scale;
      if (tall && expanded) y = 45 * scale;
    } else {
      // Place the projected face behind the left shoulder at the normal cover scale.
      const center = body.left + body.width / 2 - stage.getBoundingClientRect().left - stage.clientLeft;
      const shoulder = Math.min(body.width, body.height * .81) * .342;
      x = Math.min(0, center - shoulder - 358 * scale);
      y = (h - photoH) / 2;
    }
    stage.style.setProperty("--christmas-x", x + "px");
    stage.style.setProperty("--christmas-y", y + "px");
    // Continue only the exposed outer edge of the same photograph into the margin.
    const right = x + photoW, bottom = y + photoH;
    const edge = y > .5 ? "top" : bottom < h - .5 ? "bottom" : right < w - .5 ? "right" : "";
    if (edge) stage.dataset.christmasEdge = edge;
    else delete stage.dataset.christmasEdge;
    const gap = Math.max(0, y, h - bottom, w - right);
    stage.style.setProperty("--christmas-gap", Math.ceil(gap) + "px");
    const edgeHeight = edge === "bottom" ? photoH * 8 : photoH;
    stage.style.setProperty("--christmas-edge-size", photoW + "px " + edgeHeight + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  observer.observe(portrait);
  return () => {
    observer.disconnect();
    delete stage.dataset.christmasEdge;
    for (const name of ["x", "y", "gap", "edge-size"]) stage.style.removeProperty("--christmas-" + name);
  };
}
