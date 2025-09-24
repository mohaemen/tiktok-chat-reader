chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "TikTok_Data") {
    // Forward to all React app tabs
    chrome.tabs.query({ url: "http://localhost:5173/*" }, (tabs) => {
      for (const tab of tabs) {
        chrome.tabs.sendMessage(tab.id, msg);
      }
    });

    sendResponse({ status: "ok" });
  }
});
