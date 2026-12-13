# FYR Academy – Empire 79

A free, unofficial Lordrush field guide by BattleNasko. The static site has no runtime dependencies, external fonts, tracking code or build step. The two bundled fonts are licensed in fonts.txt.

## Publishing

Serve the repository root on GitHub Pages from main. The Pages workflow validates the site and copies the public files, including icons. For maintenance, a content-only commit to main is enough. Never include player details, login credentials, unpublished strategy, screenshots of private chat or contact information. Use a public alias and a GitHub private commit address.

## Updating through ChatGPT

Request an edit using the guide name, the fact to change, and the relevant official announcement or cropped in-game evidence when available. Edit data/guides.json, data/heroes.json or data/events.json. Keep existing IDs stable so previously shared links continue working. Use lowercase letters, digits and hyphens for new IDs. Add reference titles and HTTPS URLs to data/sources.json. Keep original publication dates and update the reviewed article’s updated date. Sections accept paragraphs, lists and tables. Run `node verify.mjs` before committing. A previous version can be restored by reverting the relevant commit.

In data/empire.json add only confirmed dates to milestones. Keep unconfirmed items in watch. The homepage selects the next dated item or the most recent past milestone. Update the preparation and follow-up text, the referenced guide IDs and announcements together. Never make a general release date stand in for our server’s date.

## Quick tips and artwork

Keep always-available alliance chat tips in the quickTips list in data/empire.json. Give each a stable quick- ID, a guide, a date and source IDs. The optional also list links related guides. Keep the title, two line breaks and message within 500 characters. The dated daily queue is separate.

Small WebP thumbnails in icons use the guide ID as the filename. Lordrush Hub provided reference artwork via its [hero directory](https://lordrushhub.com/heroes/browse/) and [events](https://lordrushhub.com/events/). Other emblems are drawn for FYR in app.js.

## Tip queue

Each data/tips.json entry has a Sofia date, title, body, guide ID and source IDs. The browser reveals the latest eligible entry from 09:00 Europe/Sofia. The queue is public in source even before display. It contains no confidential information. The archive is newest first. Visitors with a stale device clock can see a different release time. Refresh after an unscheduled content edit.

The copy payload is title, two line breaks and body. Limit the combined string to 500 characters. Check the archive for repeats. Confirm the next scheduled event first. Replace a queued entry when new evidence supersedes it and extend the queue before it ends. The last entry remains labelled as the latest tip if none is scheduled. This repository does not run a background writer or call a game API.

## Checks

Use Node 20 or newer to run the optional offline verification script. It checks IDs, cross-links, content structure, dates, simultaneous filters, search variations, simulated copy actions, time changes and data-only publication. Also verify the actual Pages URL and clipboard on mobile and desktop after deployment. Use the published URL with the guide hash to share a direct link.
