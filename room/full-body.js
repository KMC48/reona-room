// Fit the complete painting in the space between the toolbar and the reply.
// When the mobile keyboard splits the stage, the reply sits to its right.
function fitFullBodyWindow(stage) {
  const toolbar = stage.querySelector(".stage-top");
  const bubble = stage.querySelector(".dialogue-bubble");
  const drawer = stage.querySelector(".room-display-popup");
  function measure() {
    const bounds = stage.getBoundingClientRect();
    const originY = bounds.top + stage.clientTop;
    const controls = toolbar.getBoundingClientRect();
    const reply = bubble.getBoundingClientRect();
    const roomWidth = stage.clientWidth, roomHeight = stage.clientHeight;
    const start = controls.height ? Math.max(0, controls.bottom - originY) : 0;
    const replyX = reply.left - bounds.left - stage.clientLeft;
    const besideReply = reply.width && replyX > roomWidth * .30 && reply.top - originY < roomHeight * .5;
    let bottom = reply.height && !besideReply ? Math.max(0, roomHeight - (reply.top - originY)) : 0;
    if (drawer) {
      const menu = drawer.getBoundingClientRect();
      const center = bounds.left + roomWidth / 2;
      if (menu.left < center && menu.right > center && Math.abs(menu.left + menu.width/2 - center) < 20) {
        bottom = Math.max(0, roomHeight - (menu.top - originY));
      }
    }
    stage.style.setProperty("--body-top", start + "px");
    stage.style.setProperty("--body-bottom", bottom + "px");
    stage.style.setProperty("--body-width", (besideReply ? replyX : roomWidth) + "px");
  }
  measure();
  const observer = new ResizeObserver(measure);
  for (const el of [stage, toolbar, bubble]) observer.observe(el);
  if (drawer) observer.observe(drawer);
  return () => {
    observer.disconnect();
    for (const key of ["top", "bottom", "width"]) stage.style.removeProperty("--body-" + key);
  };
}
