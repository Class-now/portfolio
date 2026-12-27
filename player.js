// 再生前は表紙と再生ボタンだけを見せ、押したらその場で再生する。
// 動画ファイルは操作バーを出し、YouTube の作品は再生欄に差し替える。
for (const video of document.querySelectorAll(".works video")) {
  const box = document.createElement("div");
  box.className = "play";
  video.replaceWith(box);
  video.controls = false;
  const button = document.createElement("button");
  button.type = "button";
  box.append(video, button);
  const label = () => button.setAttribute("aria-label", (document.documentElement.lang === "en" ? "Play: " : "再生 ") + video.getAttribute("aria-label"));
  label();
  new MutationObserver(label).observe(video, { attributeFilter: ["aria-label"] });
  button.addEventListener("click", () => {
    button.remove();
    box.classList.add("playing");
    video.controls = true;
    video.play().catch(() => {}); // 自動で始まらないときも操作バーから再生できる
    video.focus();
  });
  // ほかの作品を再生したら止める
  video.addEventListener("play", () => {
    for (const other of document.querySelectorAll(".works video")) if (other !== video) other.pause();
  });
}

for (const link of document.querySelectorAll("[data-youtube]")) {
  link.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const box = document.createElement("div");
    box.className = "play playing";
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1&rel=0`;
    frame.title = link.getAttribute("aria-label");
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    box.append(frame);
    link.replaceWith(box);
    frame.focus();
  });
}
