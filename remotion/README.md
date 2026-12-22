# Portfolio motion source

These Remotion compositions are short, silent presentations of the existing public, sanitized project screenshots and conceptual diagrams. The original screenshots and application UI are not edited or replaced. This is a personal portfolio demonstration, not a recording of a running production application.

## Rebuild

Use Node.js and npm from this directory. The dependency versions are pinned in the lockfile. `npm ci` installs Remotion 4.0.551 and the other render dependencies.

```sh
npm ci
npm run render
```

The render script copies the existing public screenshot assets from the portfolio repository into a local ignored folder, renders five MP4 files and creates stills in `out/`. To render only one composition, run `npm run render -- nexus` (other IDs: `gauzy`, `desktop-timer`, `ai-automation`, `infrastructure-hero`). On Linux a packaged headless Chromium is used; on other platforms Remotion chooses its browser, or set `REMOTION_BROWSER_EXECUTABLE` to a compatible browser path. The site itself does not need npm or Remotion at runtime.

To preview/edit in Remotion Studio:

```sh
npm run studio
```

Review generated videos and poster stills before replacing any published media; the deployed media is stored under `assets/videos/`. GitHub Pages deploys the static site from the main branch as before. Do not include private assets, confidential topology, or unredacted screenshots.

## Runtime behavior

The portfolio uses HTML video controls, `preload="none"`, poster frames, text transcripts, optional playback, and lightweight CSS workflow sequences with pause and reduced-motion support. Existing screenshot galleries, themes and controls continue to work independently of videos.
