const manifest = chrome.runtime.getManifest();
const TARGET_URL = manifest.content_scripts.find(cs => cs.js.includes("react-bridge.js")).matches[0];

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "TikTok_Data") {
    chrome.tabs.query({ url: TARGET_URL }, (tabs) => {
      for (const tab of tabs) {
        chrome.tabs.sendMessage(tab.id, msg);
      }
    });
    sendResponse({ status: "ok" });
  }
});
