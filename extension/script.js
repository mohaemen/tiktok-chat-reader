function startChatObserver() {
  const tryAttach = setInterval(() => {
    const chatContainer = document.querySelector('div.absolute.w-full.top-0.left-0');

    if (chatContainer) {
      clearInterval(tryAttach);

      const observer = new MutationObserver((mutations) => {
        mutations.forEach(m => {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              const messageNode = node.querySelector('[data-e2e="chat-message"]');
              if (messageNode) {
                const userEl = messageNode.querySelector('[data-e2e="message-owner-name"]');
                const username = userEl ? userEl.getAttribute("title") : "Unknown";

                const textEl = messageNode.querySelector('div.w-full.break-words.align-middle');
                const message = textEl ? textEl.innerText.trim() : "";

                const fanBadgeImg = messageNode.querySelector('img[src*="fans_badge_icon"]');
                const isPaid = !!fanBadgeImg;

                const chatData = {
                  username,
                  message,
                  isPaid
                };

                chrome.runtime.sendMessage({ type: "TikTok_Data", data: chatData });
              }
            }
          });
        });
      });

      observer.observe(chatContainer, { childList: true, subtree: true });
    }
  }, 2000); 
}

startChatObserver();