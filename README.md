# Niklas Luhmann and the Zettelkasten

A ten-slide presentation on Niklas Luhmann and the Zettelkasten note-taking method, built as a small static web app (Vite, plain HTML/CSS/JS, no framework).

## Features

- 16:9 slides (1600×900 stage) scaled to fit any screen, from phones to projectors
- Navigation with arrow keys, Page Up/Down, Space, Home/End, the on-screen buttons or swiping
- `F` toggles full screen; controls fade out while presenting and reappear when you move the mouse
- Deep links to a slide: `…/#5` opens slide 5, and the URL follows as you move through the deck
- Print or **Save as PDF** from the browser gives one slide per page
- Fonts (Arimo, JetBrains Mono) are bundled, so it makes no requests to third-party servers and works offline once loaded

## Develop

Requires Node.js 20 or later.

```bash
npm install
npm run dev       # http://localhost:5173 with live reload
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Project layout

```
index.html            all slide markup (one <section class="slide"> per slide)
src/styles.css        theme tokens, slide layouts (.s0 … .s9), navigation, print
src/main.js           scaling, navigation, deep links, full screen
src/assets/img/       images and icons (hashed at build time)
public/favicon.svg    copied as-is
```

To add a slide, copy a `<section class="slide">` block in `index.html`, give it a `data-title`, and add its layout rules to `src/styles.css`.

## Deploy

`npm run build` produces a fully static `dist/` folder with relative paths, so it can be served from any host and any sub-path.

### GitHub Pages (set up in this repo)

1. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Merge to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site to `https://<owner>.github.io/<repo>/`.

You can also run it by hand from the **Actions** tab (*Deploy to GitHub Pages → Run workflow*).

### Docker / any container host

```bash
docker build -t luhmann-deck .
docker run --rm -p 8080:8080 luhmann-deck   # http://localhost:8080
```

The image serves the build with nginx (`nginx.conf`), caching hashed assets for a year.

### Netlify, Vercel, Cloudflare Pages

Connect the repository and use build command `npm run build` with output directory `dist`. No other settings are needed.

## Credits

Quotes: Vannevar Bush, “As We May Think” (1945); Matthew Schwartz on AI models as scientists. Mechanical-branching diagram after common Zettelkasten explanations; check image rights before publishing the deck publicly.
