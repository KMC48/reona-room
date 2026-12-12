// In the original 4:3 photograph the five performers span x=40–54%, y=59–73%.
// Frame them beside the portrait without stretching or retouching the photograph.
function frameTdc(stage) {
  const portrait = stage.querySelector(".portrait-window");
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const split = portrait.clientWidth < w * .65;
    // In short landscape view the reply occupies the right 58% of the stage.
    const zoom = split ? 1.28 : Math.max(1.22, Math.min(1.60, 1.84 - .35 * w / h));
    const height = zoom * w * .75;
    const top = split ? .51 * h - .66 * height :
      Math.min((h - height) * .31, h * (h < 450 ? .58 : .70) - height * .73);
    stage.style.setProperty("--tdc-width", zoom * w + "px");
    stage.style.setProperty("--tdc-y", top + "px");
    stage.style.setProperty("--tdc-offset", w * (split ? -.058 : .11) + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  observer.observe(portrait);
  return () => {
    observer.disconnect();
    for (const key of ["width", "y", "offset"]) stage.style.removeProperty("--tdc-" + key);
  };
}
