function frameYakatabune(stage) {
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    // Keep the boat at the left edge. On near-square stages move the
    // observation sphere (x = 65%) clear of the portrait on the right.
    const width = Math.max(.75 * h, w > 1.15 * h ? w : 1.18 * w);
    stage.style.setProperty("--yakatabune-width", width + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  return () => {
    observer.disconnect();
    stage.style.removeProperty("--yakatabune-width");
  };
}
