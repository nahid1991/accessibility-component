# Chrome Extension Build

This directory contains the Chrome Manifest V3 shell for the extension target.

## Build

Run:

```bash
npm run build
```

This writes the compiled extension scripts into this directory:

- `background.js`
- `content-script.js`

## Load Unpacked

1. Open `chrome://extensions`
2. Enable Developer mode
3. Click `Load unpacked`
4. Select the `chrome-extension` directory from this repository

The extension injects the accessibility UI into the current tab only after the toolbar action is clicked.
