chrome.runtime.onMessage.addListener((msg, sender) => {
  if (msg.action !== "archive" || !sender.tab?.id) return;
  const tabId      = sender.tab.id;
  const articleUrl = msg.url;

  // Invisible POST to archive.is; don't follow redirects
  fetch(
    `https://archive.is/submit/?url=${encodeURIComponent(articleUrl)}`,
    { method: "GET", redirect: "manual" }
  )
  .then(response => {
    // the Location header holds "/<snapshotID>"
    const loc = response.headers.get("Location") || response.headers.get("location");
    if (!loc) throw new Error("No Location header");
    const snapshotUrl = loc.startsWith("http")
      ? loc
      : `https://archive.is${loc}`;
    // only now navigate the user
    chrome.tabs.update(tabId, { url: snapshotUrl });
  })
  .catch(err => console.error("Archive failed:", err));
});
