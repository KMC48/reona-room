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
