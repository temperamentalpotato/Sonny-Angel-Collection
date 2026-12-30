SOPHIA WIJANGCO’S SONNY ANGEL COLLECTION — PERSONAL PWA

This is a personal collection tracker dedicated to Sophia Wijangco. It is designed to help her catalogue each Sonny Angel series, mark figures she owns, keep a wishlist, add personal photos and notes, and sync a newer catalogue from a shared JSON file.

SONNY ANGEL COLLECTOR PWA — REMOTE CATALOGUE SYNC EDITION

WHAT'S NEW
- Manage Catalogue (cloud icon) lets you set a shared catalogue JSON URL once.
- Sync Now fetches the newest catalogue from that URL; last successful catalogue is saved locally for offline use.
- Import a catalog.json file directly from Files on iPhone if you do not want to host it.
- Download current catalogue creates an editable JSON file to use as your update starting point.
- Ownership, notes and your uploaded figure photos remain separate from the shared catalogue and are not overwritten by catalogue updates.
- Category cards use OpenMoji category icons when a series name matches; otherwise they show the series emoji.
- A community collection photo is displayed with its CC BY 4.0 credit.

EASIEST WAY TO KEEP NEW COLLECTIONS UPDATED (GITHUB PAGES)
1. Upload the contents of this ZIP to the root of your GitHub Pages repository.
2. Open Manage Catalogue (cloud icon) in the app.
3. Paste your repository's RAW URL for catalog.json, in this format:
   https://raw.githubusercontent.com/YOUR-USERNAME/YOUR-REPOSITORY/main/catalog.json
4. Tap Save URL & Sync. You only need to save the URL once on that device/browser.
5. When a new Sonny Angel series is released, edit catalog.json in GitHub, add the new series/figures, and commit the change.
6. Open the app and tap the cloud icon > Sync Now (or the refresh arrow).

ALTERNATIVE WITHOUT A REMOTE URL
- Tap Manage Catalogue > Download current catalogue to get a JSON copy.
- Edit it using a text editor, then import the updated JSON file in the app.
- The imported catalogue is saved on that device and available offline.

CATALOGUE JSON STRUCTURE
{
  "schemaVersion": 1,
  "lastUpdated": "2027-01-15",
  "collections": [
    {
      "year": 2027,
      "series": [
        {
          "name": "Example Series",
          "emoji": "🌸",
          "officialUrl": "https://www.sonnyangel.com/en/products/",
          "figures": [
            {"name": "Example Figure", "image": "", "officialUrl": "https://www.sonnyangel.com/en/products/"}
          ]
        }
      ]
    }
  ]
}

IMPORTANT: Keep year as a number, and keep series and figures as arrays. image can be a relative path in your GitHub repository or an HTTPS image URL you have permission to use. Do not upload copyrighted official product photos unless you have permission. Keep figure names stable where possible because checklist ownership is keyed by year + series + figure name.

IMAGE RIGHTS & ATTRIBUTION
- Community collection photo: "Sonny Angels.png" by Sophans, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Sonny_Angels.png. The photo is linked in-app. It is a community collection photo, not official product artwork.
- Category icons: OpenMoji, CC BY-SA 4.0. Source: https://openmoji.org/ and https://github.com/hfg-gmuend/openmoji. Attribution: All emojis designed by OpenMoji – the open-source emoji and icon project. License: CC BY-SA 4.0. The icons are generic category symbols, not Sonny Angel figure images.
- Individual figure photos can be uploaded by the user or linked from a source whose license allows reuse. Verify each photo's license and attribution requirements.

DATA & PRIVACY
- Ownership, notes and user-uploaded photos stay in local browser storage on that device. They do not automatically sync to other devices.
- The shared catalogue JSON syncs from your URL. It does not include your personal owned checklist.
- Back up your owned checklist using the export button.
- Remote URL fetch requires an HTTPS host that allows browser access (CORS). GitHub raw URLs normally work for public repositories. If a host blocks it, import the JSON file instead.

KNOWN LIMITATIONS
- This is an unofficial fan-made tracker, not affiliated with Dreams Inc.
- The starter catalogue is not guaranteed complete or independently verified. Check each new release against the official Sonny Angel catalogue: https://www.sonnyangel.com/en/products/.
- No public official Sonny Angel bulk catalogue API has been documented here. The app does not scrape the official site.

DEPLOY
GitHub repository > Settings > Pages > Deploy from branch > main > /(root).
Open the published URL in Safari on iPhone, then use Share > Add to Home Screen.


PERSONAL NICKNAMES
Open any Sonny Angel card to give it a personal nickname. The nickname appears as the main name in the collection grid, while the original catalogue name remains underneath for reference. Search works with both names. Nicknames are stored with Sophia’s local collection data and are included in the collection backup. They are preserved when the shared catalogue is synced, as long as the figure keeps the same year, series, and catalogue name.


NEW SOPHIA FEATURES
- The uploaded pink bunny image is now the main header logo.
- Every collection/series has an Upload Collection Photo button. Photos are stored locally in this browser using IndexedDB; you can change or remove them at any time.
- The 💌 button opens a personal message for Sophia. Use Edit message and Save message to change the letter. The message is stored on this device/browser.
- The interface uses a rounded Nunito font as a free, Sonny Angel-inspired alternative; it is not the official proprietary Sonny Angel typeface.
- The existing figure nicknames, checklist, individual photo uploads and catalogue sync remain available.
- Backups now include collection cover photos and Sophia's message as well as figure photos and checklist data.


UPDATED CATALOGUE (2026-12-30)
- This supplied catalogue contains 556 figure entries across 65 series.
- The dashboard's total count now shows every figure listed in catalog.json, not only wishlist figures.
- After editing catalog.json in your GitHub repository, commit the change and tap Sync Now in the app. The figure total and series totals are recalculated automatically from the synced file.
- The official Sonny Angel website does not expose a documented public catalogue API in this app; new releases still need to be added to catalog.json before syncing.
- Figure entries now include persistent IDs so later name edits can retain nicknames, ownership, and uploaded figure photos when the ID is kept unchanged.
