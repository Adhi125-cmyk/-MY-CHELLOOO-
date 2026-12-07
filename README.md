# YOU & ME — A Love Beyond the Stars 💞

A responsive, static romantic website built with HTML, CSS and vanilla JavaScript. GSAP + ScrollTrigger are loaded from CDN for enhanced entrance and scroll animations; CSS fallbacks keep the experience usable without them.

## Run locally
1. Extract the ZIP.
2. Keep `index.html`, `style.css`, `script.js`, and the `assets` folder together.
3. Double-click `index.html` to open it in a modern browser.

## Your photographs
- `assets/couple_display.jpg` is the **fifth photograph you uploaded**, used as the large central heart-framed hero photograph.
- `assets/memory1.jpg` through `assets/memory6.jpg` contain the other uploaded photos for the memory gallery.
- To replace any image, use the same filename so the website paths remain correct.

## Add background music (optional)
Place your own audio file at `assets/romantic_music.mp3`. The player starts only when clicked. If the file is absent, the player explains that the file needs to be added.

## Optional relationship timer
Open `script.js` and set:
```js
const relationshipDate = 'YYYY-MM-DD';
```
Use your actual date. Leave it empty to show the built-in no-date message.

## Deploy with Netlify Drop
1. Visit https://app.netlify.com/drop
2. Sign in or create a free Netlify account if prompted.
3. Drag the **extracted `you_and_me_love_universe` folder** (the folder containing `index.html`) onto the Drop area.
4. Netlify will publish the static site and provide a public URL.

No backend, database, or build step is required.

## Notes
- Internet is needed for Google Fonts and GSAP CDN enhancements. The site remains functional with local CSS/JavaScript if those CDNs are unavailable.
- The site respects `prefers-reduced-motion`.
- No music autoplays.
