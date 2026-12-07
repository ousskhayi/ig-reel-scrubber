# Store listing: Chrome Web Store and Edge Add-ons

Upload: `dist/reel-scrubber-1.1.0.zip` (run `./scripts/package.sh`).

## Name
Reel Scrubber for Instagram

## Summary (max 132 chars)
Seek and scrub Instagram Reels and videos on the web, like the mobile app. No login, no data collected.

## Description
Watching Reels on instagram.com and missed a moment? On the web there is no way to jump back a few seconds. Reel Scrubber adds the draggable progress bar you know from the mobile app.

- Drag the bar to jump to any second of a Reel or video
- See the current time and total length while you hover or drag
- Skip with the left and right arrow keys (2, 5 or 10 seconds)
- Clicking the bar never pauses the video or opens the post
- Turn it off, hide the time or change the step from the popup

Private by design: no login, no Instagram API, no analytics, no network requests. The only permission is storage, for your settings.

Free and open source: https://github.com/ousskhayi/ig-reel-scrubber

Not affiliated with Instagram or Meta.

## Category
Chrome: Tools (or Entertainment). Edge: Productivity.

## Single purpose (Chrome)
Adds a draggable progress bar to videos on instagram.com so users can seek within Reels and videos.

## Permission justification
- storage: saves the user's 4 settings (enabled, show time, arrow keys, seek step).
- Host access (content script on https://www.instagram.com/*): needed to draw the progress bar over videos on Instagram pages. No other sites.

## Remote code
No. All code is in the package.

## Data usage (Chrome privacy tab)
Collects none of the listed data types. Certify: not sold, not used for unrelated purposes, not used for creditworthiness.

## Privacy policy URL
https://github.com/ousskhayi/ig-reel-scrubber/blob/main/PRIVACY.md

## Images
- Icon 128x128: extension/icons/icon128.png
- Screenshots 1280x800: store/store-screenshot-1.png, store/store-screenshot-2.png
  (Add one real screenshot taken on instagram.com once tested there.)
- Small promo tile 440x280: store/store-promo-small-440x280.png
- Marquee 1400x560 (optional): store/store-promo-marquee-1400x560.png

## Notes
- Chrome Web Store: one-time 5 USD developer fee. Review usually takes a few days.
- Edge Add-ons (Partner Center): free. The same zip works.
- "for Instagram" in the name is the accepted way to name a third-party tool; do not use the Instagram logo.
