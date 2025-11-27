# Chrome Extension Starter Template

This is a starter template for building Chrome Extensions using Manifest V3.

## Structure

- `manifest.json`: Configuration file for the extension.
- `background.js`: Service worker script (runs in the background).
- `content.js`: Script that runs on web pages.
- `popup.html` / `popup.js` / `popup.css`: The extension's popup UI.
- `icons/`: Directory for extension icons (currently empty).

## How to use

1.  Clone this repository or download the source code.
2.  Open Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** in the top right corner.
4.  Click **Load unpacked**.
5.  Select the `chrome-extension-template` directory.
6.  The extension should now be installed and visible in your toolbar.

## Customization

-   **Icons**: Add your own icons (16x16, 48x48, 128x128) to the `icons/` folder.
    -   Once you have added the icons, add the following to your `manifest.json`:
        ```json
        "icons": {
          "16": "icons/icon16.png",
          "48": "icons/icon48.png",
          "128": "icons/icon128.png"
        }
        ```
-   **Permissions**: Update `manifest.json` with the permissions your extension requires.
-   **Logic**: Modify `background.js`, `content.js`, and `popup.js` to implement your desired functionality.

## Debugging

-   **Popup**: Right-click the extension icon and select "Inspect popup" to open DevTools for the popup.
-   **Background Script**: Click the "service worker" link in the extension card on `chrome://extensions/` to inspect the background script.
-   **Content Script**: Open DevTools on the web page the extension is running on.
