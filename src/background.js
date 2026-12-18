// Service worker: runs in the background, no DOM access.
// Use it for install/update hooks, cross-tab state, and messages from content scripts.

const DEFAULT_SETTINGS = {
  enabled: true,
};

chrome.runtime.onInstalled.addListener(async () => {
  // Fill in any settings that don't exist yet, keeping values the user already set.
  const current = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  await chrome.storage.sync.set(current);
  console.log('[PoE2 Better Trade] installed, settings:', current);
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  switch (message?.type) {
    case 'ping':
      sendResponse({ ok: true, from: 'background' });
      break;
    default:
      break;
  }
  // Return true here instead if you need to call sendResponse asynchronously.
  return false;
});
