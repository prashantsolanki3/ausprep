# AusPrep — Australian Citizenship Test Prep

Offline-capable study and quiz app for the Australian citizenship test, covering the testable section of *Our Common Bond*.

## Live site

- Primary: https://ausprep.prashantsolanki.com
- Fallback: https://prashantsolanki3.github.io/ausprep/

## What it is

A static, installable web app for studying and practising questions from *Our Common Bond* (testable section). Includes:

- Study notes organised by chapter
- Practice mode with instant feedback
- Timed mock test simulating real exam conditions
- Australian values reference
- Progress stats (stored locally in your browser)

Works fully offline once loaded.

## Stack

- Static HTML / CSS / vanilla JavaScript — no build step, no npm
- PWA with service worker for offline support
- Hosted on GitHub Pages

## Local dev

From the repo root:

```
python3 -m http.server 8765
```

Then visit http://localhost:8765 in your browser.

Any static file server works; the above is convenient because it ships with macOS.

## Source attribution

Content is adapted from *Our Common Bond* (testable section), Department of Home Affairs.

© Commonwealth of Australia 2020, licensed under Creative Commons Attribution 4.0 International (CC BY 4.0) — https://creativecommons.org/licenses/by/4.0/

This is a study aid, not an official publication.

## DNS setup (for forks)

If you fork this, update `CNAME` to your own subdomain and add a DNS CNAME record pointing your subdomain to `<yourgithubuser>.github.io`. Then in the repo's GitHub Pages settings, enable Pages from the `main` branch root and enforce HTTPS.
