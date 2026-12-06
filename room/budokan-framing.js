// The two plates contain the same photographed plaque at these source coordinates.
function frameBudokan(stage) {
  const portrait = stage.querySelector(".portrait-window");
  const controls = stage.querySelectorAll(".stage-top > fieldset, .room-display-trigger, .stage-top > button");

  function update() {
    const width = stage.clientWidth, height = stage.clientHeight;
    const wide = width >= height * .72;
    const plate = wide
      ? {width: 3254, height: 1210, center: 1608, top: 209}
      : {width: 1254, height: 1820, center: 608, top: 129};
    const scale = Math.max(width / plate.width, height / (plate.height - plate.top),
      wide ? Math.min(width / 1150, 1.25) : Math.min(width / 720, Math.max(.55, height / 1550)));
    const photoWidth = plate.width * scale;
    const halfPlaque = 87 * scale;
    const top = 4;
    const gap = 5;
    const origin = stage.getBoundingClientRect().left + stage.clientLeft;
    const rect = portrait.getBoundingClientRect();
    const stageTop = stage.getBoundingClientRect().top + stage.clientTop;
    const headX = rect.left - origin + rect.width / 2;
    const headRadius = Math.min(rect.width * .115, rect.height * .10);
    const head = [headX - headRadius, headX + headRadius];
    const preferred = width * .36;
    const minCenter = Math.max(halfPlaque + gap, width - (plate.width - plate.center) * scale);
    const maxCenter = Math.min(width - halfPlaque - gap, plate.center * scale);
    const occupied = rect.top - stageTop + 24 > top + 77 * scale ? [] : [head];
    for (const el of controls) {
      if (!el.offsetWidth || getComputedStyle(el).visibility === "hidden") continue;
      const bounds = el.getBoundingClientRect();
      if (bounds.top - stageTop < top + 77 * scale) occupied.push([bounds.left - origin, bounds.right - origin]);
    }

    // Pan only the photograph. Try the preferred crop and the edges of the
    // fixed controls, including narrow gaps where the plaque is partly visible.
    const candidates = [preferred, ...occupied.flatMap(([left, right]) =>
      [left - halfPlaque - gap, right + halfPlaque + gap])];
    let center = preferred;
    let bestCost = Infinity;
    for (const x of candidates) {
      const candidate = Math.max(minCenter, Math.min(maxCenter, x));
      let overlap = 0;
      for (const [left, right] of occupied) {
        overlap += Math.max(0, Math.min(candidate + halfPlaque, right) - Math.max(candidate - halfPlaque, left));
      }
      const clipping = Math.max(0, 296 * scale - candidate, candidate + 306 * scale - width);
      const cost = 5 * overlap + Math.abs(candidate - preferred) + clipping;
      if (cost < bestCost) {
        center = candidate;
        bestCost = cost;
      }
    }
    stage.toggleAttribute("data-wide-budokan", wide);
    stage.style.setProperty("--budokan-size", photoWidth + "px");
    stage.style.setProperty("--budokan-x", (center - plate.center * scale) + "px");
    stage.style.setProperty("--budokan-y", (top - plate.top * scale) + "px");
  }

  update();
  const observer = new ResizeObserver(update);
  for (const el of [stage, portrait, ...controls]) observer.observe(el);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-wide-budokan");
    for (const key of ["size", "x", "y"]) stage.style.removeProperty("--budokan-" + key);
  };
}
