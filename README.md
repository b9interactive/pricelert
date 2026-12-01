# Pricelert · Trust, Legal and Contact

The public trust, legal and contact pages for **Pricelert**, the local-first price
tracker for Android by B9 Interactive.

Live site: <https://b9interactive.github.io/pricelert/>

## What is here

| File | Purpose |
|---|---|
| `index.html` | Trust overview, how price checks work, and links to both legal documents |
| `privacy.html` | Full **Privacy Policy** (15 sections) |
| `terms.html` | Full **Terms of Service** (17 sections) |
| `contact.html` | Support email, what to include, help topics and common answers |
| `styles.css` | The Pricelert design system: warm bone canvas, evergreen depth, eight accents, light and dark themes, print layout |
| `script.js` | Theme and accent persistence, display panel, mobile navigation, print, copy email, reading progress and contents highlight |
| `assets/` | App icons, favicon and the Instrument Serif and Manrope fonts used by the app |

The pages use no analytics, no advertising, no cookies and no remote fonts. The only
stored values are the visitor's theme and accent choice, kept in `localStorage`.

## Design

The palette and type come from the Android app (`ui/theme/Color.kt` and
`ui/theme/Type.kt`):

- **Canvas:** bone `#F3EFE5`, paper `#FBF8F1`, ink `#17211C`
- **Dark:** night `#0B110E`, surface `#121A15`, ink `#F0F3E9`
- **Accents:** Evergreen, Clay, Iris, Lime, Ocean, Rose, Amber, Plum, with the same
  light and dark ramps the app uses
- **Type:** Instrument Serif for display, Manrope for body and controls
- **Shape:** hairline cards, 22 to 28 px radii, restrained motion

The theme control offers Auto, Light and Dark. Auto follows the operating system and
updates when the system theme changes. Both choices are saved in the browser.

## Preview locally

```bash
cd /Users/bunty/Github/b9interactive/pricelert
python3 -m http.server 8080
```

Then open <http://localhost:8080/>. Do not open the files with `file://`, because the
local fonts and relative assets need an HTTP origin.

## Publish to GitHub Pages

The repository is intended to be public at `b9interactive/pricelert` and served from
the root of `main`. Commit the files first so there is a branch to push:

```bash
cd /Users/bunty/Github/b9interactive/pricelert
git add .
git commit -m "Add Pricelert trust, legal and contact pages"
gh repo create b9interactive/pricelert --public --source=. --remote=origin --push
gh api -X POST repos/b9interactive/pricelert/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

After the first deployment, the site is available at:

- Home and trust overview: <https://b9interactive.github.io/pricelert/>
- Privacy Policy: <https://b9interactive.github.io/pricelert/privacy.html>
- Terms of Service: <https://b9interactive.github.io/pricelert/terms.html>
- Contact and support: <https://b9interactive.github.io/pricelert/contact.html>

Set the Privacy Policy and Terms URLs in Play Console and pass them to the Android release build:

```bash
./gradlew :app:assembleRelease \
  -PpricelertPrivacyUrl=https://b9interactive.github.io/pricelert/privacy.html \
  -PpricelertTermsUrl=https://b9interactive.github.io/pricelert/terms.html
```

## Keeping the copy in sync

The hosted text must match the in-app legal screens. The home page should keep the same two document links, section counts and effective date. The contact page must use the same support email and response window as the app. When behavior changes, update:

1. `app/src/main/java/com/b9interactive/pricelert/ui/legal/LegalScreens.kt`
2. `store/privacy-policy.html` and `store/terms-of-service.html` in the app repo
3. `index.html`, `privacy.html`, `terms.html` and `contact.html` in this repository

Visible copy follows the app voice: no em or en dashes, no legal citations in the
body, and no disclosure of internal libraries or the capture fallback order.

## Contact

Questions about these documents: <b9interactive@gmail.com>.

© 2026 B9 Interactive. Pricelert is not affiliated with any merchant.
