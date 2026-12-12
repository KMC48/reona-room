// Use the same 4:3 monitor slide in both views, clear of the character's face.
function frameKyoka(stage) {
  const portrait = stage.querySelector(".portrait-window");
  const screen = stage.querySelector(":scope > .kyoka-monitor");
  function update() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const tall = w < 1.15 * h;
    stage.toggleAttribute("data-kyoka-portrait", tall);
    // On tall phones retain the sign and all five chairs, then fade the floor.
    const width = tall ? Math.min(1.24 * w, Math.max(w * 1.19, h * .75))
                       : Math.max(w * 1.19, h * 1.5);
    const height = width / (tall ? .75 : 1.5);
    const x = (w - width) * .5;
    const y = Math.min(0, (h - height) * (tall ? .19 : .36));
    stage.toggleAttribute("data-kyoka-floor", height < h);
    stage.style.setProperty("--kyoka-width", width + "px");
    stage.style.setProperty("--kyoka-y", y + "px");

    const body = portrait.getBoundingClientRect();
    // In the short mobile layout the whole right column is reserved for chat.
    const split = body.width < w * .65;
    const limit = w / 2 - Math.min(body.width, body.height * .84) * .21;
    const size = split ? Math.min(h * .47, w * .114) : Math.min(h * .47, limit - w * .025, w * .36);
    const top = y + height * (tall ? .257 : .224);
    const left = split ? .014 * w : Math.max(.025 * w, Math.min(limit - size, x + width * .23 - size / 2));
    screen.style.left = left + "px";
    screen.style.top = (split ? h * .25 : Math.max(top, Math.min(108, h * .32))) + "px";
    screen.style.transform = "scale(" + size / 640 + ")";
  }
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  observer.observe(portrait);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-kyoka-portrait");
    stage.removeAttribute("data-kyoka-floor");
    stage.style.removeProperty("--kyoka-width");
    stage.style.removeProperty("--kyoka-y");
  };
}
