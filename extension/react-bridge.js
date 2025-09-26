chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  window.postMessage({ type: "TikTok_Data", data: msg.data }, "*");
});