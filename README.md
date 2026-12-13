# VOENGAMES — studio website

This is the source of the VOENGAMES studio website. It is published with **GitHub Pages**.

- **Live address:** https://voen-games.github.io
- **GitHub repository:** `Voen-Games/voen-games.github.io` (organization `Voen-Games`). This repo is only for the website; game code is kept in local git.
- **Hosting:** GitHub Pages. Every commit to the `main` branch goes live automatically within a few minutes. There is no build step: plain HTML and CSS, no framework.
- `.nojekyll`: an empty file that turns off Jekyll processing. Do not delete it.

> **For the AI assistant reading this:** The owner writes in Turkish, so reply in Turkish. Read this file before you make changes. When you are done, give the owner the changed files (or a zip) to upload to GitHub with *Add file → Upload files*, overwriting the old ones.

---

## Folder structure

```
/
├── index.html          Studio home page: hero + "GAMES" list (one card per game)
├── favicon.ico         Site icon (browsers also look for it at the root)
├── app-ads.txt         AdMob authorized-seller file (shared by ALL games, see below)
├── .nojekyll
├── README.md           This file
├── assets/
│   ├── site.css        Shared styles for every page (colours, card, doc page, footer)
│   ├── voengames-logo.png   VOENGAMES V logo, transparent (orange + white, for dark backgrounds)
│   ├── favicon.png
│   ├── kerf-icon.png        Game icon (one <slug>-icon.png per game)
│   └── pixelconstruction-icon.png
├── pixelconstruction/     Pixel Construction Sim (same three files as kerf/)
└── kerf/               One folder per game. The folder name is the game's "slug"
    ├── index.html      Game page: card, Google Play button, about, privacy, support
    ├── privacy.html    Privacy Policy (English)
    └── gizlilik.html   Privacy Policy (Turkish)
```

## Studio details (use them exactly as written)

| Field | Value |
|---|---|
| Studio name | **VOENGAMES** (Instagram: voenngames) |
| Public contact email | **voenngames@gmail.com** (two n's) |
| AdMob publisher ID | `pub-1794413594033516` |
| Language | Pages are mainly English, with a Turkish section or a Turkish page where needed |

⚠️ Only the email above appears on the site. Never put the owner's personal email or home address on the site.

## Design tokens (`assets/site.css`)

- **Colours:**
  - navy `#2E3A50` (header and hero)
  - cream `#EEF4EE` (page background)
  - surface `#F8FBF6` (cards)
  - ink `#2C3B37` (text)
  - dim `#56685F` (secondary text)
  - accent `#EE9D5F` (orange pill/button)
  - label `#C2672A` (orange label text)
  - line `#D4E2D9`
- **Fonts:** Fredoka 600 (headings, game names) and Figtree 400/600/700 (body), from Google Fonts.
  ⚠️ Fredoka does not have the Turkish letters **İ, ş, ğ, Ş, Ğ**. Do not use Fredoka in Turkish headings; use Figtree instead.
- **Components:** `.card` (game card), `.pill` (orange label/button), `.doc` (text page), `.box` (highlighted note), `.lang` (EN/TR language switch).

## Games

| Game | Slug / folder | Google Play package | Store link | Status |
|---|---|---|---|---|
| Pixel Construction Sim | `pixelconstruction/` | `com.voengames.pixelconstructionsim` | https://play.google.com/store/apps/details?id=com.voengames.pixelconstructionsim | Coming soon (no store link on the page yet) |
| Kerf: Wood Puzzle (TR store name: *Kerf: Ahşap Bulmaca*) | `kerf/` | `com.voengames.kerf` | https://play.google.com/store/apps/details?id=com.voengames.kerf | Live (published November 2026) |

Pixel Construction Sim details: Unity 6, Android only, 23 missions + Free Roam, 4 machines, AdMob interstitials between missions only (no rewarded, no banner), UMP consent form (Settings → Privacy & ads), no accounts, progress and Free Roam world saved on the device only, EN/TR/DE/FR, target audience 13+.

When it goes live: add the store link to the card and button, change the pill to "Now on Google Play", and update the status above.

Kerf details: Unity 6, Android only, 100 levels, AdMob (rewarded hint + interstitial between levels), UMP consent form, no accounts, progress saved on the device only, PEGI 3, target audience 13+.

---

## Adding a new game (checklist)

Pick a slug: short, lowercase, no spaces or Turkish characters, e.g. `blokz`.

1. **Game folder:** Copy the `kerf/` folder and rename it to `<slug>/`.
2. **`<slug>/index.html`:**
   - Change the title, description, game name, eyebrow (genre label), "About the game" text (EN + TR) and feature bullets.
   - Change the Google Play link to `https://play.google.com/store/apps/details?id=<package>` (no `&hl=`, so each user sees the store page in their own language).
   - Before the game is on the store: remove the `href` from the card and button, and write "Coming soon to Google Play" in the pill.
   - Update the nav links (`../<slug>/`, `../<slug>/privacy.html`).
3. **Icon:** Add `assets/<slug>-icon.png`, a 512×512 PNG, the same image as the Play Store icon.
4. **Privacy pages (`<slug>/privacy.html` and `gizlilik.html`):**
   - Change the game name, effective date, and the list of data the game stores on the device.
   - Section 3 (Advertising) must list **only the services the game actually uses**. If the game has no ads, remove that section. If it uses another SDK (Firebase Analytics, Unity Ads, Play Games Services, in-app purchases…), add it with a link to that SDK's privacy policy.
   - The privacy policy must match the Play Console **Data safety** form and the **Ads** declaration.
5. **Home page (`index.html`):** In the `GAMES` section, copy the Kerf card (`<a class="card" …>…</a>`) and add the new game, newest game first. The card links to `<slug>/`. The pill reads "Now on Google Play" or "Coming soon to Google Play".
6. **Footer:** The footer on every page currently links to Kerf's privacy pages. When there is a second game:
   - On the home page, change the footer to a general link ("Games & privacy" → each game page).
   - On each game's pages, link the footer to that game's own privacy pages.
7. **`app-ads.txt`:** One file covers all the studio's apps on the same AdMob account, so **do not change it** for a new game. Add a new line only if you add a different ad network or a different AdMob account. The format is one line per seller:
   `google.com, pub-1794413594033516, DIRECT, f08c47fec0942fa0`
8. **Play Console (for the new app):**
   - Privacy policy URL: `https://voen-games.github.io/<slug>/privacy.html`
   - Store settings → Website: `https://voen-games.github.io` (domain only, no path). AdMob looks for `app-ads.txt` on this domain.
9. **AdMob:** Create a new app and ad units for the new game. Once the game is on the store, link it with *Add app store*. Choose **add to the existing AdMob app** (not "create a new app"), otherwise the app ID inside the game will not match. app-ads.txt verification usually finishes within 24 hours.
10. **Check:** After uploading, open `/`, `/<slug>/`, `/<slug>/privacy.html` and `/<slug>/gizlilik.html` on a phone. Check the links, the Turkish characters and the width at 400 px.

## Small notes

- Store links go in **without** `&hl=en`.
- Instagram/Meta "website visits" ads do not accept a Play Store link directly (it is an "App URL"). If a page is needed for such an ad, use the game page `https://voen-games.github.io/<slug>/` (it has the Google Play button).
- Images go in `assets/`. Keep file names lowercase with no spaces.
