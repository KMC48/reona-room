// This viewer is independent of the live portrait and its saved wardrobe.
// It mounts only when opened. Both the thumbnail and the stage use the same file.
function mountTurntable(view, sources, scenes, scene, light, outfit = "tshirt", hair = "long") {
  const angles = ["正面", "右斜め前", "右向き", "右斜め後ろ", "後ろ姿", "左斜め後ろ", "左向き", "左斜め前"];
  const icons = {
    close: "M6 6l12 12M18 6 6 18",
    plus: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0Zm-2 4.6L21 21M7.5 10.5h6m-3-3v6",
    minus: "M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0Zm-2 4.6L21 21M7.5 10.5h6",
    previous: "M15 5l-7 7 7 7", next: "M9 5l7 7-7 7",
    swipe: "M2 12h20m-5-5 5 5-5 5M7 7l-5 5 5 5",
    reset: "M4 10a8 8 0 1 1 2 8M4 4v6h6",
    photo: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm-2 12 4-4 4 4 5-6 5 6M9 8.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0"
  };
  const icon = key => `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`;
  view.innerHTML = `
    <header class="turn-head">
      <span class="turn-mark" aria-hidden="true">R</span>
      <div class="turn-heading"><h2 id="turn-title">360°回転</h2><p>※ Tシャツとブレザーのみ</p></div>
      <button type="button" class="turn-zoom">${icon("plus")}アップ</button>
      <button type="button" class="turn-close" aria-label="360°回転を閉じる" autofocus>${icon("close")}</button>
      <div class="turn-looks">
        <div class="turn-outfit" role="group" aria-label="衣装">
          <button type="button" value="tshirt">Tシャツ</button>
          <button type="button" value="uniform">ブレザー</button>
        </div>
        <label class="turn-hair"><span>髪型</span>
          <select aria-label="髪型">
            <option value="long">ロング</option>
            <option value="short">ショート</option>
            <option value="twintails">ツインテール</option>
          </select>
        </label>
      </div>
    </header>
    <div class="turn-stage">
      <div class="turn-backdrop room-scene-swatch" aria-hidden="true"></div>
      <div class="turn-arch" aria-hidden="true"></div>
      <div class="turn-ground" aria-hidden="true"></div>
      <div class="turn-painting"></div>
      <button type="button" class="turn-arrow turn-left" aria-label="左に45度回す">${icon("previous")}</button>
      <button type="button" class="turn-arrow turn-right" aria-label="右に45度回す">${icon("next")}</button>
      <p class="turn-message" role="status">読み込み中…</p>
    </div>
    <div class="turn-controls">
      <div class="turn-status">
        <output aria-live="polite" aria-atomic="true"></output>
        <span>${icon("swipe")}<span class="turn-gesture">左右にスワイプ</span><span class="turn-mouse">左右にドラッグ</span></span>
      </div>
      <div class="turn-strip" role="group" aria-label="向きを選ぶ"></div>
      <div class="turn-actions">
        <label class="turn-scene">${icon("photo")}<select aria-label="背景を選ぶ"></select></label>
        <button type="button" class="turn-reset">${icon("reset")}正面に戻す</button>
      </div>
    </div>`;
  const find = selector => view.querySelector(selector);
  const stage = find(".turn-stage"), painting = find(".turn-painting");
  const strip = find(".turn-strip"), status = find("output"), notice = find(".turn-message");
  const select = find(".turn-scene select"), backdrop = find(".turn-backdrop");
  const hairstyle = find(".turn-hair select"), outfits = find(".turn-outfit").children;
  const close = find(".turn-close"), zoom = find(".turn-zoom");
  if (view instanceof HTMLDialogElement) close.onclick = () => view.close();
  else close.remove();

  const roomOnly = new Set(["rui", "kanon", "iroha", "rena"]);
  for (const [id, title] of scenes) {
    if (!roomOnly.has(id)) select.add(new Option("背景　" + title, id));
  }
  select.value = roomOnly.has(scene) ? "default" : scene;
  backdrop.dataset.lighting = light;
  backdrop.dataset.sample = select.value;
  select.onchange = () => { backdrop.dataset.sample = select.value; };

  let index = 0, drag = null;
  const pictures = angles.map((angle, i) => {
    const picture = new Image();
    picture.draggable = false;
    picture.hidden = i !== 0;
    picture.onload = () => {
      if (index === i) notice.hidden = true;
    };
    picture.onerror = () => {
      if (index === i) notice.textContent = "画像を読み込めませんでした";
    };
    painting.append(picture);
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", angle + " " + i*45 + "度");
    button.setAttribute("aria-pressed", "false");
    const thumb = new Image();
    thumb.alt = "";
    thumb.draggable = false;
    button.append(thumb);
    button.onclick = () => face(i);
    strip.append(button);
    return picture;
  });

  function face(value) {
    pictures[index].hidden = true;
    strip.children[index].setAttribute("aria-pressed", "false");
    index = (value % angles.length + angles.length) % angles.length;
    const picture = pictures[index];
    picture.hidden = false;
    strip.children[index].setAttribute("aria-pressed", "true");
    notice.hidden = picture.complete && picture.naturalWidth > 0;
    notice.textContent = picture.complete ? "画像を読み込めませんでした" : "読み込み中…";
    status.textContent = angles[index] + "　" + index*45 + "°";
    view.dataset.angle = index*45;
  }

  // Fetch just the eight images for this pairing and keep the selected angle and zoom.
  function dress(key) {
    outfit = key;
    const current = sources[key][hairstyle.value];
    for (const button of outfits) button.setAttribute("aria-pressed", String(button.value === key));
    const description = find(".turn-outfit [aria-pressed=true]").textContent + "・" + hairstyle.selectedOptions[0].text;
    pictures.forEach((picture, i) => {
      picture.alt = description + "のれおな　" + angles[i];
      picture.src = current[i];
      strip.children[i].firstChild.src = current[i];
    });
    face(index);
  }
  hairstyle.value = hair;
  hairstyle.onchange = () => dress(outfit);
  for (const button of outfits) button.onclick = () => dress(button.value);
  dress(outfit);
  find(".turn-left").onclick = () => face(index - 1);
  find(".turn-right").onclick = () => face(index + 1);
  find(".turn-reset").onclick = () => face(0);
  zoom.onclick = () => {
    const closer = view.toggleAttribute("data-closeup");
    zoom.innerHTML = closer ? icon("minus") + "全身" : icon("plus") + "アップ";
  };
  view.onkeydown = event => {
    if (event.target.matches("select") || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft") face(index - 1);
    else if (event.key === "ArrowRight") face(index + 1);
    else if (event.key === "Home") face(0);
    else return;
    event.preventDefault();
    if (strip.contains(event.target)) strip.children[index].focus({preventScroll:true});
  };

  // Keep pointer capture off the arrows. Each detent advances one view and stays put on release.
  stage.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || event.target.closest("button")) return;
    stage.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, x:event.clientX, step:Math.max(34, Math.min(76, stage.clientWidth/9))};
  };
  stage.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const steps = Math.trunc((event.clientX - drag.x) / drag.step);
    if (steps) {
      face(index + steps);
      drag.x += steps * drag.step;
    }
  };
  stage.onlostpointercapture = stage.onpointercancel = () => { drag = null; };
}
