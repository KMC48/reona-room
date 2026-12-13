// Match the same phone layouts as the chat dock, including landscape on touch devices.
function useMobileStage() {
  const [mobile, setMobile] = (0,n.useState)(false);
  (0,n.useLayoutEffect)(() => {
    const query = window.matchMedia(mobileChatScreen);
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return mobile;
}

// Let each phrase wrap as a unit without changing its spoken or accessible text.
function phoneText(text) {
  const starts = {
    "思い出をひとつ話したい": "思い出を",
    "会えなくてさみしい": "会えなくて",
    "今日はちょっと聞いて": "今日はちょっと",
    "来てくれてありがとう。今日はどんな話しよっか？": "来てくれてありがとう。"
  };
  if (!Object.hasOwn(starts, text)) return text;
  return [starts[text], text.slice(starts[text].length)].map((phrase, i) =>
    (0,r.jsx)("span", {className: "phone-phrase", children: phrase}, i));
}

function allowsFullscreen(room) {
  if (room?.requestFullscreen) return document.fullscreenEnabled !== false;
  return !!room?.webkitRequestFullscreen && document.webkitFullscreenEnabled !== false;
}

function panelClose(label, onClick, className = "panel-close") {
  return (0,r.jsx)("button", {
    type: "button", className, "aria-label": label, title: label, onClick,
    children: (0,r.jsx)("svg", {
      viewBox: "0 0 24 24", width: 20, height: 20, fill: "none", stroke: "currentColor",
      strokeWidth: 1.8, strokeLinecap: "round", "aria-hidden": true,
      children: (0,r.jsx)("path", {d: "M6 6l12 12M18 6 6 18"})
    })
  });
}

function panelHeading(title, close) {
  return (0,r.jsxs)("div", {className: "panel-heading", children: [
    panelClose(title + "を閉じる", close),
    (0,r.jsx)("span", {children: title})
  ]});
}

function restoreCaption(onClick) {
  return (0,r.jsx)("button", {
    type: "button", className: "caption-restore", "aria-label": "メッセージを表示",
    title: "メッセージを表示", onClick,
    children: (0,r.jsx)("svg", {
      viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "currentColor",
      strokeWidth: 1.7, strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": true,
      children: (0,r.jsx)("path", {d: "M4 17a3 3 0 0 1-1-2.3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-7l-6 4v-4zM8 9h8m-8 4h5"})
    })
  });
}

// Scroll just the thumbnail strip, not the portrait or page behind it.
function watchSceneSelection(stage) {
  const strip = stage.querySelector(".room-scene-grid");
  const selected = strip?.querySelector("input:checked")?.parentElement;
  if (!selected) return;
  function reveal() {
    const box = selected.getBoundingClientRect(), bounds = strip.getBoundingClientRect();
    if (box.left < bounds.left || box.right > bounds.right) {
      strip.scrollLeft += box.left - bounds.left + (box.width - bounds.width) / 2;
    }
  }
  reveal();
  // Rotation can change from three columns to two after the window resize event.
  const observer = new ResizeObserver(reveal);
  observer.observe(selected);
  return () => observer.disconnect();
}

function sceneStep(direction, selected, choose) {
  const label = direction < 0 ? "前の背景" : "次の背景";
  const step = () => {
    const index = roomBackgroundOptions.findIndex(([id]) => id === selected);
    const count = roomBackgroundOptions.length;
    choose(roomBackgroundOptions[(index + count + direction) % count][0]);
  };
  return (0,r.jsx)("button", {
    type:"button", className:"scene-step", "aria-label":label, title:label, onClick:step,
    children:(0,r.jsx)("svg", {
      viewBox:"0 0 24 24", width:20, height:20, fill:"none", stroke:"currentColor",
      strokeWidth:1.8, strokeLinecap:"round", strokeLinejoin:"round", "aria-hidden":true,
      children:(0,r.jsx)("path", {d:direction < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"})
    })
  });
}

function ScreenHelp({dialogRef}) {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const steps = ios ? [
    "このページをSafariで開きます。",
    "共有メニューで「ホーム画面に追加」を選びます。",
    "「Webアプリとして開く」があればオンにし、「追加」をタップします。"
  ] : [
    "このページをChromeなどのブラウザで直接開きます。",
    "メニューに「ホーム画面に追加」や「アプリをインストール」があれば選びます。"
  ];
  return (0,r.jsxs)("dialog", {
    ref: dialogRef, className: "screen-help", "aria-labelledby": "screen-help-title",
    children: [
      (0,r.jsx)("h2", {id: "screen-help-title", children: "もっと広い画面で見るには"}),
      (0,r.jsx)("p", {children: "このままでも拡大表示で楽しめます。ブラウザのバーを隠したいときは、ホーム画面からの起動をお試しください。"}),
      (0,r.jsx)("ol", {children: [...steps, "ホーム画面の「REONA ROOM」から開きます。"].map(step =>
        (0,r.jsx)("li", {children: step}, step))}),
      (0,r.jsx)("button", {type: "button", onClick: () => dialogRef.current.close(), children: "閉じる"})
    ]
  });
}
