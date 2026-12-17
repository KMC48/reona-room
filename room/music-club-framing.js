// The room can be narrower than the viewport, especially beside the chat.
function frameMusicClub(stage) {
  const update = () => stage.toggleAttribute("data-club-portrait", stage.clientWidth < 1.1 * stage.clientHeight);
  update();
  const observer = new ResizeObserver(update);
  observer.observe(stage);
  return () => {
    observer.disconnect();
    stage.removeAttribute("data-club-portrait");
  };
}
