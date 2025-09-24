let debug = false;

log("extension loaded.");

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    log("message recieved.");
  if (msg.type === "TikTok_Data") {
    log("➡️ Forwarding to React app:", msg.data);
    window.postMessage({ type: "TikTok_Data", data: msg.data }, "*");
  }
});

function log(...args) {
  if (debug) console.log("[TikTok Ext]", ...args);
}

window.addEventListener("message", (e) => {
  if (e.data?.type === "EXT_DEBUG") {
    debug = !!e.data.enabled;
    console.log(`🔧 Debug ${debug ? "ON" : "OFF"}`);
  }
});