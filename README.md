# Reel Scrubber for Instagram

A draggable, Instagram-mobile-style progress bar for Reels and videos on **instagram.com**. Jump to any second instead of rewatching from the start.

Chrome and Edge, Manifest V3. No login, no Instagram API, no data collected.

<p align="center"><img src="docs/reel-scrubber-demo.gif" alt="Dragging the progress bar on a reel" width="360"></p>

## Features

- **Drag to seek**: the bar sits on the video you are watching. The video pauses while you drag, then resumes.
- **Time bubble**: current time and total, on hover and while dragging.
- **Arrow keys**: `←` and `→` skip 2, 5 or 10 seconds (ignored while you type in a text field).
- **Stays out of the way**: clicks on the bar never pause the video or open the post.
- **Settings**: turn it on or off, hide the time, enable arrow keys and pick the step. Synced with `chrome.storage.sync`.

<p align="center"><img src="docs/popup.png" alt="Settings popup" width="290"></p>

## Install

From the stores: coming soon (Chrome Web Store, Edge Add-ons).

Manually:

1. Download this repo (Code > Download ZIP) and unzip it, or grab the zip from Releases.
2. Open `chrome://extensions` or `edge://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the `extension` folder.

To update, replace the files and click the reload button on the extension card.

## Permissions and privacy

| Permission | Why |
| --- | --- |
| `storage` | Saves your 4 settings. |
| Content script on `https://www.instagram.com/*` | Draws the bar over videos on Instagram. |

No network requests, no analytics, no account. See [PRIVACY.md](PRIVACY.md).

## How it works

`extension/content.js` adds one fixed-position bar to the page. On every animation frame it finds the most visible (or playing) `<video>`, places the bar over its bottom edge and reads `currentTime`, `duration` and `buffered`. Dragging sets `currentTime`. Instagram's markup is never modified, so the extension keeps working when Instagram changes its class names.

## Develop

```bash
# Try it without Instagram: a local page with a test clip
python3 -m http.server 8000      # from the repo root
# open http://localhost:8000/test/demo.html

# Build the store zip (manifest.json at the zip root)
./scripts/package.sh             # -> dist/reel-scrubber-<version>.zip
```

Theme: dark, lime accent `#c2f33e`, Geist fonts, matching [oussama-khayi.com](https://oussama-khayi.com).

## License

MIT for the code. Geist fonts: SIL Open Font License 1.1.

Not affiliated with or endorsed by Instagram or Meta.

Made by [Oussama Khayi](https://oussama-khayi.com).
