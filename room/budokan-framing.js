// The two plates contain the same photographed plaque at these source coordinates.
function frameBudokan(stage) {
  const wardrobe = stage.querySelector(".outfit-switch");
  const settings = stage.querySelector(".room-display-trigger");
  const portrait = stage.querySelector(".portrait-window");
  const controls = stage.querySelectorAll(".stage-top > fieldset, .room-display-trigger, .stage-top > button");
  const toolbar = stage.querySelector(".stage-top");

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
    const minCenter = width - (plate.width - plate.center) * scale;
    const maxCenter = plate.center * scale;

    // Choose the nearest clear gap that keeps the whole photo behind the stage.
    function place(relocated) {
      const occupied = rect.top - stageTop + 24 > top + 77 * scale ? [] : [head];
      for (const el of controls) {
        if (relocated.includes(el) || !el.offsetWidth || getComputedStyle(el).visibility === "hidden") continue;
        const bounds = el.getBoundingClientRect();
        occupied.push([bounds.left - origin, bounds.right - origin]);
      }
      occupied.sort((a, b) => a[0] - b[0]);
      let left = 0, best = null;
      for (const [start, end] of [...occupied, [width, width]]) {
        const lo = Math.max(left + halfPlaque + gap, minCenter);
        const hi = Math.min(start - halfPlaque - gap, maxCenter);
        if (lo <= hi) {
          const candidate = Math.min(hi, Math.max(lo, preferred));
          if (best === null || Math.abs(candidate - preferred) < Math.abs(best - preferred)) best = candidate;
        }
        left = Math.max(left, end);
      }
      return best;
    }

    let center = Math.max(minCenter, Math.min(maxCenter, preferred));
    let bestCost = Infinity;
    // Prefer open space, but allow controls to sit below the plaque when
    // keeping the controls in a single row would push the banner offscreen.
    for (const relocated of [[], [settings], [wardrobe], [settings, wardrobe]]) {
      const candidate = place(relocated);
      if (candidate === null) continue;
      const clipping = Math.max(0, 296 * scale - candidate, candidate + 306 * scale - width);
      const cost = Math.abs(candidate - preferred) + clipping + relocated.length * Math.min(48, width * .085);
      if (cost < bestCost) {
        center = candidate;
        bestCost = cost;
      }
    }
    stage.toggleAttribute("data-wide-budokan", wide);
    stage.style.setProperty("--budokan-size", photoWidth + "px");
    stage.style.setProperty("--budokan-x", (center - plate.center * scale) + "px");
    stage.style.setProperty("--budokan-y", (top - plate.top * scale) + "px");
    for (const [element, name] of [[settings, "settings"], [wardrobe, "wardrobe"]]) {
      const naturalTop = element.offsetTop + toolbar.offsetTop;
      const bounds = element.getBoundingClientRect();
      const covered = bounds.left - origin < center + halfPlaque && bounds.right - origin > center - halfPlaque;
      const offset = covered ? Math.max(0, top + 77 * scale + 2 - naturalTop) : 0;
      stage.style.setProperty("--budokan-" + name + "-offset", offset + "px");
    }
  }

  update();
  const observer = new ResizeObserver(update);
  for (const el of [stage, portrait, ...controls]) observer.observe(el);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-wide-budokan");
    for (const key of ["size", "x", "y", "wardrobe-offset", "settings-offset"]) stage.style.removeProperty("--budokan-" + key);
  };
}
