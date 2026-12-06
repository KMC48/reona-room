const mobileChatScreen = "(max-width: 740px), (pointer: coarse) and (orientation: landscape) and (max-width: 960px)";

function mountMobileChat(room) {
  const media = window.matchMedia(mobileChatScreen);
  const viewport = window.visualViewport;
  const stage = room.querySelector(".stage");
  const form = room.querySelector(".conversation-section .chat-form");
  if (!form) return;
  const field = form.querySelector("input");
  let previousTop = 0;

  function clearSize() {
    delete room.dataset.chatViewport;
    room.style.removeProperty("--chat-visible-height");
    room.style.removeProperty("--chat-visible-bottom");
  }

  function measure() {
    if (!media.matches) return clearSize();
    const top = viewport?.offsetTop ?? 0;
    const height = viewport?.height ?? window.innerHeight;
    room.style.setProperty("--chat-visible-height", height + "px");
    room.style.setProperty("--chat-visible-bottom", top + height + "px");
    const sideBySide = height < 370 || (window.innerWidth >= 600 && height < 550);
    room.dataset.chatViewport = sideBySide ? "short" : height < 550 ? "compact" : "full";
    previousTop = top;
  }

  function showStage() {
    if (!media.matches || (viewport && viewport.scale !== 1)) return;
    const bounds = stage.getBoundingClientRect();
    const top = viewport?.offsetTop ?? 0;
    if (bounds.top >= top && bounds.bottom <= form.getBoundingClientRect().top) return;
    window.scrollBy({top: bounds.top - top - 3, behavior: "instant"});
  }

  function resize() {
    measure();
    if (document.activeElement === field) showStage();
  }
  function pan() {
    if (previousTop !== viewport.offsetTop) resize();
  }
  function engage(event) {
    if (event.target === field || event.type === "submit" ||
        (event.type === "click" && event.target.closest(".suggestions button"))) {
      measure();
      showStage();
    }
  }
  measure();
  room.addEventListener("focusin", engage);
  room.addEventListener("click", engage);
  form.addEventListener("submit", engage);
  media.addEventListener("change", resize);
  window.addEventListener("resize", resize);
  viewport?.addEventListener("resize", resize);
  viewport?.addEventListener("scroll", pan);
  return () => {
    room.removeEventListener("focusin", engage);
    room.removeEventListener("click", engage);
    form.removeEventListener("submit", engage);
    media.removeEventListener("change", resize);
    window.removeEventListener("resize", resize);
    viewport?.removeEventListener("resize", resize);
    viewport?.removeEventListener("scroll", pan);
    clearSize();
  };
}
