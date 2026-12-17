// Frame the gold balloons behind the live portrait as the stage expands or rotates.
function frameLastBirthday(stage) {
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const tall = w < h;
    const width = tall ? Math.max(1.32 * w, .93 * h) : 1.51 * w;
    stage.toggleAttribute("data-birthday-portrait", tall);
    stage.style.setProperty("--birthday-width", width + "px");
    // The top row of lettering starts 29.5% down the portrait photograph.
    stage.style.setProperty("--birthday-y", (.19 * h - .295 * width * 4 / 3) + "px");
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-birthday-portrait");
    stage.style.removeProperty("--birthday-width");
    stage.style.removeProperty("--birthday-y");
  };
}
