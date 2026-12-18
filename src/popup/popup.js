const enabledInput = document.getElementById('enabled');
const versionEl = document.getElementById('version');

versionEl.textContent = `v${chrome.runtime.getManifest().version}`;

chrome.storage.sync.get({ enabled: true }).then(({ enabled }) => {
  enabledInput.checked = enabled;
});

enabledInput.addEventListener('change', () => {
  chrome.storage.sync.set({ enabled: enabledInput.checked });
});
