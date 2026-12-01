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
├── index.html          Home: full-screen navy, logo + wordmark, games as an app-icon grid
├── 404.html            "Page not found" page (GitHub Pages uses it automatically)
├── favicon.ico         Site icon (browsers also look for it at the root)
├── app-ads.txt         AdMob authorized-seller file (shared by ALL games, see below)
├── .nojekyll
├── README.md           This file
├── assets/
│   ├── site.css        Shared styles for every page
│   ├── site.js         EN/TR switch + screenshot carousel (no libraries)
│   ├── fonts/          Fredoka + Figtree, self-hosted (no Google Fonts request)
│   ├── og/             Social share images, 1200×630 JPG (home.jpg, <slug>.jpg)
│   ├── shots/          Game screenshots for the carousels (<slug>-1.webp, …)
│   ├── voengames-logo.png   VOENGAMES V logo, transparent (for dark backgrounds)
│   ├── apple-touch-icon.png, favicon.png
│   └── <slug>-icon.png      Game icon, 512×512 (one per game)
├── pixelconstruction/  Pixel Construction Sim (same three files as kerf/)
└── kerf/               One folder per game. The folder name is the game's "slug"
    ├── index.html      Game page: hero + status, carousel, pitch / how to play / why you'll love it / follow
    ├── privacy.html    Privacy Policy (English)
    └── gizlilik.html   Privacy Policy (Turkish)
```

## English / Turkish

- Home and game pages contain both languages. Mark text with `class="en"` or `class="tr"`; the EN/TR button shows one and hides the other. English shows by default; Turkish is chosen automatically when the phone is set to Turkish, and the choice is remembered. `?lang=tr` in a link forces Turkish.
- The tab title comes from `data-title-en` / `data-title-tr` on `<html>`.
- Privacy pages stay as two separate files (`privacy.html`, `gizlilik.html`), because their URLs are used in Play Console and AdMob.
- ⚠️ Fredoka has no **İ, ş, ğ, Ş, Ğ**. In Turkish, headings switch to Figtree automatically. Game names stay in Fredoka (`class="latin"`).

## Screenshot carousel

Each game page has a swipeable carousel. Right now it shows designed "feature" slides. To add real screenshots, put the images in `assets/shots/` and add one line per image at the top of `<div class="track">`:

```html
<figure class="slide shot"><img src="../assets/shots/kerf-1.webp" alt="Cutting a curved plank" loading="lazy"></figure>
```

Any aspect ratio works (portrait or landscape); slides are 440 px tall on phones and 500 px on desktop. A missing image is hidden automatically. Keep each file under ~300 KB (WebP or JPG).

## Studio details (use them exactly as written)

| Field | Value |
|---|---|
| Studio name | **VOENGAMES** (Instagram: voenngames) |
| Public contact email | **voenngames@gmail.com** (two n's) |
| AdMob publisher ID | `pub-1794413594033516` |
| Language | Pages are mainly English, with a Turkish section or a Turkish page where needed |

⚠️ Only the email above appears on the site. Never put the owner's personal email or home address on the site.

## Design tokens (`assets/site.css`)

- **Brand:** navy `#222C48` → deep navy `#151B2E` (home background, footer), orange gradient `#FFB25B` → `#FF6E5A` (from the logo; "On Google Play" badge).
- **Content:** cream `#EEF4EE` (page background), surface `#F8FBF6` (cards), ink `#2C3B37`, dim `#56685F`, label `#C2672A`, line `#D4E2D9`.
- **Per-game theme:** `body.g-kerf` (green `#2F4A44`, wood `#E2A86C`) and `body.g-pcs` (dark brown `#2B231D`, yellow `#F7B928`). A new game gets its own `body.g-<name>` block with `--g-bg`, `--g-bg-2`, `--g-accent`.
- **Fonts:** Fredoka 600 (display, game names) and Figtree (body, Turkish headings), self-hosted in `assets/fonts/`.
- **Components:** `.app` (home icon), `.badge.live` / `.badge.soon`, `.status`, `.play-btn`, `.carousel` / `.slide`, `.story` (sections), `.steps`, `.loves`, `.chip`, `.doc` (privacy text), `.box`, `.lang`.

## Games

| Game | Slug / folder | Google Play package | Store link | Status |
|---|---|---|---|---|
| Pixel Construction Sim | `pixelconstruction/` | `com.voengames.pixelconstructionsim` | https://play.google.com/store/apps/details?id=com.voengames.pixelconstructionsim | Coming soon (no store link on the page yet) |
| Kerf: Wood Puzzle (TR store name: *Kerf: Ahşap Bulmaca*) | `kerf/` | `com.voengames.kerf` | https://play.google.com/store/apps/details?id=com.voengames.kerf | Live (published November 2026) |

Pixel Construction Sim details: Unity 6, Android only, expected on Google Play in early December 2026, 23 missions + Free Roam, 4 machines, AdMob interstitials between missions only (no rewarded, no banner), UMP consent form (Settings → Privacy & ads), no accounts, progress and Free Roam world saved on the device only, EN/TR/DE/FR, target audience 13+.

When it goes live: in `pixelconstruction/index.html` replace the "Coming soon" block with the Google Play button (copy it from `kerf/index.html`, change the link), change the status to `class="status live"` with "On Google Play" / "Google Play'de"; on the home page change its badge to `class="badge live"`; update the share image (`assets/og/pixelconstruction.jpg`) and the status above.

Kerf details: Unity 6, Android only, 100 levels, AdMob (rewarded hint + interstitial between levels), UMP consent form, no accounts, progress saved on the device only, PEGI 3, target audience 13+.

---

## Adding a new game (checklist)

Pick a slug: short, lowercase, no spaces or Turkish characters, e.g. `blokz`.

1. **Game folder:** Copy the `kerf/` folder and rename it to `<slug>/`.
2. **`<slug>/index.html`:**
   - Change the `<title>`, `data-title-en/tr`, description, the Open Graph tags (`og:title`, `og:description`, `og:url`, `og:image`, canonical) and `body class="game g-<name>"`.
   - Change the hero (icon, name, subtitle, status), the carousel slides and the four story sections, in EN and TR.
   - Google Play link: `https://play.google.com/store/apps/details?id=<package>` (no `&hl=`). Before the game is on the store, use the "Coming soon" block from `pixelconstruction/index.html` instead of the button.
   - Add a share image `assets/og/<slug>.jpg` (1200×630).
3. **Icon:** Add `assets/<slug>-icon.png`, a 512×512 PNG, the same image as the Play Store icon.
4. **Privacy pages (`<slug>/privacy.html` and `gizlilik.html`):**
   - Change the game name, effective date, and the list of data the game stores on the device.
   - Section 3 (Advertising) must list **only the services the game actually uses**. If the game has no ads, remove that section. If it uses another SDK (Firebase Analytics, Unity Ads, Play Games Services, in-app purchases…), add it with a link to that SDK's privacy policy.
   - The privacy policy must match the Play Console **Data safety** form and the **Ads** declaration.
5. **Home page (`index.html`):** in `<ul class="apps">` copy one `<li class="app">…</li>` and add the new game, newest first. Badge: `badge live` "On Google Play" or `badge soon` "Coming soon" (EN + TR).
6. **Footer:** the footer is the same on every page. Add the new game under "Games" and its two privacy links under "Privacy" on **every** page (home, 404, each game page, each privacy page).
7. **`app-ads.txt`:** One file covers all the studio's apps on the same AdMob account, so **do not change it** for a new game. Add a new line only if you add a different ad network or a different AdMob account. The format is one line per seller:
   `google.com, pub-1794413594033516, DIRECT, f08c47fec0942fa0`
8. **Play Console (for the new app):**
   - Privacy policy URL: `https://voen-games.github.io/<slug>/privacy.html`
   - Store settings → Website: `https://voen-games.github.io` (domain only, no path). AdMob looks for `app-ads.txt` on this domain.
9. **AdMob:** Create a new app and ad units for the new game. Once the game is on the store, link it with *Add app store*. Choose **add to the existing AdMob app** (not "create a new app"), otherwise the app ID inside the game will not match. app-ads.txt verification usually finishes within 24 hours.
10. **Check:** After uploading, open `/`, `/<slug>/`, `/<slug>/privacy.html` and `/<slug>/gizlilik.html` on a phone. Check the links, the EN/TR switch, the Turkish characters and the width at 400 px. Test the share preview with a link in WhatsApp or https://www.opengraph.xyz.

## Small notes

- Store links go in **without** `&hl=en`.
- Instagram/Meta "website visits" ads do not accept a Play Store link directly (it is an "App URL"). If a page is needed for such an ad, use the game page `https://voen-games.github.io/<slug>/` (it has the Google Play button).
- Images go in `assets/`. Keep file names lowercase with no spaces.
