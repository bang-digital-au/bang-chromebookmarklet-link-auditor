# bang-chromebookmarklet-link-auditor

A browser bookmarklet for quick internal link auditing. Run it on any page to instantly highlight every link by status and get a summary panel.

## What it does

- Checks every internal link (same origin) via `fetch HEAD`
- Skips external links and `javascript:`/`mailto:` hrefs
- Colour-codes links directly on the page:
  - **Green** — valid (200 OK)
  - **Orange** — redirected (3xx)
  - **Red** — broken (4xx/5xx or network error)
  - **Yellow dashed** — external (skipped)
- Shows a fixed summary panel (top-right) with counts and a breakdown of broken/redirected links

## Install

1. Copy the entire contents of `bookmarklet.js`
2. Create a new bookmark in Chrome
3. Paste it into the URL field
4. Name it something like "Link Auditor"

## Usage

Navigate to any page on your site and click the bookmark. It runs in the background for a few seconds while it checks each link, then the summary panel appears. Click **Close** to dismiss.

**Note:** Only checks same-origin links. Cross-origin requests are blocked by the browser's same-origin policy, so external links are highlighted yellow and skipped.

## Files

| File | Purpose |
|------|---------|
| `bookmarklet.js` | The minified one-liner to paste into Chrome |
| `src/link-auditor.js` | Readable source — edit this if you want to modify behaviour |

## Naming convention

Bang Digital Chrome bookmarklets follow the pattern `bang-chromebookmarklet-{purpose}`.
