const $ = (id) => document.getElementById(id);
const urlInput = $("videoUrl"), statusBox = $("status"), previewWrap = $("previewWrap"), video = $("preview");
let currentUrl = "";
let deferredPrompt = null;

function setStatus(message, type="") {
  statusBox.textContent = message;
  statusBox.className = "status" + (type ? " " + type : "");
}
function isDirectVideoUrl(value) {
  try {
    const u = new URL(value);
    return ["http:", "https:"].includes(u.protocol) && /\.(mp4|webm|ogg|mov|m4v)(?:$|[?#])/i.test(u.pathname + u.search);
  } catch { return false; }
}
$("pasteBtn").addEventListener("click", async () => {
  try { urlInput.value = await navigator.clipboard.readText(); setStatus("Link pasted. Select Preview video."); }
  catch { setStatus("Clipboard access was blocked. Paste the link into the field manually.", "error"); }
});
$("previewBtn").addEventListener("click", () => {
  const value = urlInput.value.trim();
  if (!value) return setStatus("Please paste a direct video-file URL first.", "error");
  if (!isDirectVideoUrl(value)) {
    previewWrap.hidden = true;
    return setStatus("This does not look like a direct video file URL. Snapchat share-page links need a separate authorized integration and are not supported by this starter version.", "error");
  }
  currentUrl = value;
  video.src = value;
  previewWrap.hidden = false;
  $("fileLabel").textContent = new URL(value).pathname.split("/").pop() || "Video preview";
  video.load();
  video.onloadedmetadata = () => setStatus("Video is ready to preview.", "success");
  video.onerror = () => setStatus("Could not load this video. The host may block browser access or the link may have expired.", "error");
  setStatus("Loading preview…");
});
$("downloadBtn").addEventListener("click", async () => {
  if (!currentUrl) return;
  try {
    const response = await fetch(currentUrl);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const blob = await response.blob();
    if (!blob.type.startsWith("video/")) throw new Error("The link did not return a video file.");
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = objectUrl;
    a.download = (new URL(currentUrl).pathname.split("/").pop() || "video.mp4").replace(/[^\w.-]/g, "_");
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    setStatus("Download started.", "success");
  } catch (error) {
    // Fallback to browser navigation; some hosts disallow cross-origin fetch.
    const a = document.createElement("a"); a.href = currentUrl; a.target = "_blank"; a.rel = "noopener";
    a.click();
    setStatus("The host blocked direct saving. Opened the video link in a new tab; use the browser’s save option if available.", "error");
  }
});
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault(); deferredPrompt = event; $("installBtn").hidden = false;
});
$("installBtn").addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null; $("installBtn").hidden = true;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
