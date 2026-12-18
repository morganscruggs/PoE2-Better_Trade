# PoE2 Better Trade

A Chrome extension (Manifest V3) that improves the [Path of Exile 2 trade site](https://www.pathofexile.com/trade2).

## Project layout

```
manifest.json            Extension manifest (permissions, scripts, icons)
icons/                   Toolbar and store icons (16/32/48/128 px)
src/
  background.js          Service worker: install hooks, messaging
  content/
    content.js           Runs on pathofexile.com/trade2/* pages
    content.css          Styles injected into the trade site
  popup/
    popup.html/.js/.css  The toolbar popup (has an on/off toggle)
```

## Load it in Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder (the one containing `manifest.json`).
4. Open a trade search, e.g. https://www.pathofexile.com/trade2/search/poe2/Standard, and check the
   DevTools console for `[PoE2 Better Trade] content script loaded`.

## Development loop

- **Content script / CSS changes:** click the reload icon on the extension card in `chrome://extensions`,
  then refresh the trade tab.
- **Popup changes:** just reopen the popup (reload the extension if you changed `manifest.json`).
- **Background logs:** click the **service worker** link on the extension card to open its DevTools.
- **Content script logs:** the normal DevTools console on the trade page.

## Notes

- The trade site is a single-page app: results load after the page itself, so expect to use a
  `MutationObserver` (or wait for elements) rather than reading the DOM once on load.
- Content scripts run in an isolated world: they share the DOM with the page but not its JS variables.
- Settings live in `chrome.storage.sync`; defaults are set in `src/background.js`.
