declare const chrome: any;

function isInjectableUrl(url?: string): boolean {
  if (!url) {
    return false;
  }

  if (
    url.startsWith("chrome://") ||
    url.startsWith("chrome-extension://") ||
    url.startsWith("edge://") ||
    url.startsWith("about:") ||
    url.startsWith("view-source:")
  ) {
    return false;
  }

  if (url.startsWith("https://chrome.google.com/webstore")) {
    return false;
  }

  return /^https?:\/\//.test(url);
}

chrome.action.onClicked.addListener((tab: { id?: number; url?: string }) => {
  if (!tab.id) {
    return;
  }

  if (!isInjectableUrl(tab.url)) {
    console.warn(
      "Accessibility extension cannot be injected into this page",
      tab.url || "<unknown>",
    );
    return;
  }

  chrome.scripting
    .executeScript({
      target: { tabId: tab.id },
      files: ["content-script.js"],
    })
    .catch((error: unknown) => {
      const message =
        error instanceof Error ? error.message : String(error);
      console.error(
        "Failed to inject accessibility extension",
        {
          tabId: tab.id,
          url: tab.url,
          message,
        },
      );
    });
});
