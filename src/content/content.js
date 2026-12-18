// Content script: runs on https://*.pathofexile.com/trade2/* pages.
// It can read and modify the page DOM, but runs in an isolated JS world
// (it cannot see the page's own JavaScript variables).

(() => {
  const LOG_PREFIX = '[PoE2 Better Trade]';
  const ENABLED_CLASS = 'pbt-enabled';

  function applyEnabled(enabled) {
    document.documentElement.classList.toggle(ENABLED_CLASS, enabled);
  }

  async function init() {
    const { enabled } = await chrome.storage.sync.get({ enabled: true });
    applyEnabled(enabled);
    console.log(LOG_PREFIX, 'content script loaded, enabled =', enabled);
  }

  // React to the popup toggle without needing a page reload.
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && 'enabled' in changes) {
      applyEnabled(changes.enabled.newValue);
    }
  });

  init();
})();
