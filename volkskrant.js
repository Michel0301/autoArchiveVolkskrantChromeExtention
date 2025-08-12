// Runs on any whitelisted news article
(() => {
  chrome.runtime.sendMessage({
    action: "archive",
    url: location.href
  });
})();
