let debug = false;

log("extension loaded.");

log("TikTok Chat Extension script loaded.");

function startChatObserver() {
  const tryAttach = setInterval(() => {
    const chatContainer = document.querySelector('div.absolute.w-full.top-0.left-0');

    if (chatContainer) {
      clearInterval(tryAttach);

      const observer = new MutationObserver((mutations) => {
        mutations.forEach(m => {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1) { // only element nodes
              const messageNode = node.querySelector('[data-e2e="chat-message"]');
              if (messageNode) {
                const userEl = messageNode.querySelector('[data-e2e="message-owner-name"]');
                const username = userEl ? userEl.getAttribute("title") : "Unknown";

                const textEl = messageNode.querySelector('div.w-full.break-words.align-middle');
                const message = textEl ? textEl.innerText.trim() : "";

                const chatData = {
                  username,
                  message,
                  timestamp: Date.now()
                };

                log("New chat:", chatData);

                // Send data to background
                chrome.runtime.sendMessage({ type: "TikTok_Data", data: chatData }, (response) => {
                  log("↔️ Received response:", response);
                });
              }
            }
          });
        });
      });

      observer.observe(chatContainer, { childList: true, subtree: true });
      log("✅ TikTok chat observer started.");
    } else {
      warn("❌ Chat container not found yet, retrying...");
    }
  }, 2000); // retry every 2s until found
}



// window.postMessage({ type: "EXT_DEBUG", enabled: true }, "*"); // turn on
// window.postMessage({ type: "EXT_DEBUG", enabled: false }, "*"); // turn off
// Start observing
startChatObserver();

function log(...args) {
  if (debug) console.log("[TikTok Ext]", ...args);
}

window.addEventListener("message", (e) => {
  if (e.data?.type === "EXT_DEBUG") {
    debug = !!e.data.enabled;
    console.log(`🔧 Debug ${debug ? "ON" : "OFF"}`);
  }
});