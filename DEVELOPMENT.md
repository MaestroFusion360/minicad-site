# MiniCAD website development

A standalone MiniCAD capabilities and limitations site in English and Russian. Technical content comes from `features.md` and its complete Russian translation `features_ru.md`; the current version comes from their `# MiniCAD X.Y.Z` headings. The site is independent of the private MiniCAD source repository.

## Build

Requires uv and Node.js 26 (the CI version), or a compatible Node.js 22.22.2+ or 24.15.0+ release. uv manages Python and the local `.venv`.

```sh
uv sync --locked --group dev
npm ci
npm run build
npm run check
```

To build the page, start the local server and open the browser on Windows:

```powershell
.\scripts\start.ps1
```

Press Enter in the terminal to stop the server. To use another port: `.\scripts\start.ps1 -Port 8001`. If the requested port is occupied, the script automatically selects a free port and opens that address.

Run these commands from the repository root. The repository is split by role: `tools/` holds the Python generator, `templates/` its page template, `scripts/` the entry points (`start.ps1`, `release.ps1`, `build-setup.ps1`, `serve.py`, `check-site.mjs`) and `tests/` the automated tests. The generator writes `index.html` and `ru/index.html` at the root.

`index.html` and `ru/index.html` are generated together. Edit `features.md` and `features_ru.md` together, not the generated HTML. Keep the `# MiniCAD X.Y.Z` heading, introductory paragraph, and nine section headings (`2D CAD`, `Technical Drawings`, `3D View`, `Milling CAM`, `Turning CAM`, `Cutting CAM`, `CAM Tools, NC and Playback`, `CLI`, `Limitations`). The first paragraph in each capability section supplies the overview card description. The Markdown tables supply the detailed descriptions.

The site is static. JavaScript only adds search, category filtering, and expand/collapse controls. Screenshot previews use the same full-viewport viewer as Easy G-Code Plot. There are no analytics or runtime dependencies on remote services.

## Screenshots

Add screenshots to `assets/images/` using the base names below. The generator uses the first file that exists with `.webp`, `.png`, `.jpg` or `.jpeg`. Any image dimensions are accepted; screenshots keep their original proportions without cropping. Clicking an image opens an in-page preview. Escape or the close icon closes the preview. Open original opens the full-size file. Without JavaScript the image opens directly.

The screenshots are stored as lossless WebP. Convert a replacement without touching the build:

```sh
ffmpeg -i cad.png -c:v libwebp -lossless 1 -compression_level 6 cad.webp
rm cad.png
```

Lossless WebP keeps small UI text and thin lines pixel-identical, and it cuts the image payload by more than half: all 42 screenshots go from about 3.2 MB to 1.2 MB, and the nine landing images from about 1.5 MB to 0.6 MB. The Open Graph card uses `hero.webp` as well, so no PNG screenshots are kept; a scraper that does not render WebP shows no preview for shared links. The build reads the dimensions of both formats, so `width`/`height` and `og:image:*` stay correct.

- `hero` — main application workspace
- `cad` — 2D CAD
- `drawing` — technical drawings
- `solid` — 3D View
- `milling` — milling toolpaths
- `turning` — turning toolpaths
- `cutting` — cutting
- `cam` — tools / NC / playback
- `cli` — command-line interface

If a file is missing, the generator uses a screenshot placeholder. Run `npm run build` after adding screenshots. If filenames or extensions change, update the corresponding links in `README.md` and in `documentation/` as well.

## Publishing

Put `MiniCADvX.Y.Z-source.zip` and the Windows x64 portable `MiniCADvX.Y.Z.zip` in the Git-ignored `dist/` directory. The installer packages the GUI and CLI directly from the portable archive, so both downloads contain the same binaries. Building setup requires only Inno Setup 6.3 or later; Python, uv, compilers, and dependency downloads are not needed. Pass `-InnoSetupPath` if `ISCC.exe` is in a custom location.

Update the version in `features.md`, `features_ru.md`, and `README.md`, then run `npm run build`. To check the site and build the installer without committing or publishing, run:

```powershell
.\scripts\release.ps1 -Version X.Y.Z -DryRun
```

The result is `dist/MiniCADvX.Y.Z-setup.zip`, containing `MiniCADvX.Y.Z-setup.exe`. To build only the installer, run `.\scripts\build-setup.ps1 -Version X.Y.Z`.

Install GitHub CLI and authenticate with `gh auth login` using an account with write access to the repository. Publish the release with:

```powershell
.\scripts\release.ps1 -Version X.Y.Z -Message "update the MiniCAD release" -Push
```

`-Message` is required when there are pending changes to commit. Without `-Push`, the script creates the commit and tag locally. With `-Push`, it checks both pushes, sends the tag to `origin`, and uploads the installer, portable build, and application source archives to a GitHub draft. It verifies the uploads, publishes the draft, then pushes the site branch with links to the three assets. If any of these steps fails, rerun the same version from the clean release commit with `-Push` to continue.

Deploy the static files `index.html`, `styles.css`, `site.js`, `assets/`, `ru/`, `docs/`, `docs.css`, `docs.js`, `sitemap.xml`, `404.html`, `features.md`, `features_ru.md`, `LICENSE`, and `.nojekyll` to any static host. The generated `docs/` directory includes a search index for each published language. The `tools/`, `templates/` and `documentation/` directories are build inputs. For GitHub Pages, keep **Settings → Pages → Deploy from a branch → main → / (root)**. The documentation entry is at `/minicad-site/docs/` on the project site.

Both Markdown sources are linked from the website and will be public when deployed. It is a standalone, publication-oriented description, not a copy of the private source-code documentation. Check its contents before publishing.

## Search engines

The site is a GitHub Pages project page, so every public URL lives under `/minicad-site/`. `BASE_URL` in `tools/build_docs.py` is the only place that records this prefix; canonical links, `hreflang`, Open Graph, Twitter Card, `sitemap.xml` and the links in `404.html` all derive from it. Change that constant when the deployment moves.

- Each page declares one absolute `canonical` and absolute `hreflang` alternates for `en`, `ru` and `x-default`. The documentation pages add a reciprocal pair for the same article in the other language, and `Open Graph`/`Twitter` tags reuse the canonical URL.
- `docs/` duplicates the Russian documentation index. It is generated for the `/minicad-site/docs/` entry point, declares `/minicad-site/docs/ru/` as its canonical and is excluded from `sitemap.xml`.
- `sitemap.xml` and `404.html` are generated by `npm run build`, so a forgotten rebuild fails CI like any other generated file. The sitemap lists exactly the canonical URLs of the published pages and omits `404.html`.
- Do not add `robots.txt` to this repository. Crawlers only read it from the host root (`https://maestrofusion360.github.io/robots.txt`), so a copy under `/minicad-site/` is ignored. Submit `/minicad-site/sitemap.xml` in the search console instead.
- `404.html` is returned by GitHub Pages for any missing path, at any depth. Its links must therefore stay absolute, and it carries `noindex`. Its own layout rules are inlined in the page: a local preview of the file loads the deployed `styles.css`, which may be older than the working tree, so the page must not depend on it for its layout.

## User documentation

Russian articles are in `documentation/ru/`. Use the application reference and current interface to verify menu paths, parameters, results and limitations. Keep shared screenshots in `assets/images/` in English. Use localized alternative text in each manual. The site build uses the Markdown and screenshots stored in this repository.

1. Add the article to both manuals under the same section directory, such as `documentation/ru/cad/45-example.md` and `documentation/en/cad/45-example.md`. Its first line is a single `# Title`. Use `##` and lower headings in the body.
2. Keep the ASCII section and article IDs stable. The article above is published at `docs/ru/cad/example/`. Changing the numeric prefix changes article order. The section order and optional featured articles come from `documentation/<language>/navigation.json`.
3. Use `[link](doc:cad/example#procedure)` for cross-references and `## Heading {#procedure}` when the fragment must stay stable. Use `/assets/images/example.png` for images and include alternative text. GitHub-style blockquotes such as `> [!WARNING]` render as callouts. Tables and fenced code use Markdown.
4. Run `npm run build` and `npm run check`. Include the regenerated `docs/` pages and search indexes in the same commit as the Markdown. The build removes obsolete generated pages, and CI checks that the committed outputs match.

English articles are in `documentation/en/`. Both manuals are published together, and the build fails unless they contain the same articles with the same stable anchors: an English article cannot be added on its own, and every `{#anchor}` fragment must match its Russian counterpart. Ordering, section titles and the featured list come from each language's `navigation.json`, so those may differ. The language switch opens the same article in the other language.

## Project files

- `README.md` — public MiniCAD overview and screenshots
- `DEVELOPMENT.md` — this guide
- `features.md` — English source of capabilities and limitations
- `features_ru.md` — Russian source of capabilities and limitations
- `index.html`, `ru/index.html` — generated pages
- `sitemap.xml`, `404.html` — generated crawler and error-page files
- `styles.css` — responsive layout
- `site.js` — progressive UI enhancements
- `assets/` — logo and screenshots
- `tools/build.py` — Markdown-to-HTML generator
- `tools/build_docs.py` — manual, search indexes, metadata, sitemap and 404 page
- `tools/localization.py` — Russian interface labels and heading mapping
- `templates/docs-page.html` — template for the generated documentation pages
- `scripts/start.ps1` — builds the site and opens it in the browser
- `scripts/serve.py` — local static server started by `start.ps1`
- `scripts/check-site.mjs` — local and same-origin resources, anchors and HTML structure checks
- `scripts/build-setup.ps1`, `scripts/release.ps1` — installer and GitHub Release pipelines
- `tests/*.test.mjs` — page, language, media and SEO tests

Everything under `tools/`, `templates/`, `scripts/` and `tests/` is development-only; the published site consists of the files listed in Publishing.

## License

The site source is MIT licensed; see `LICENSE`. This does not relicense the MiniCAD application or third-party assets. The Lucide logo retains its ISC license in `assets/LUCIDE-LICENSE`.

## Checks

`npm run check` verifies the generated pages, `sitemap.xml` and `404.html`, Ruff, ESLint, Stylelint, formatting, local and same-origin absolute resources, anchors, canonical and `hreflang` reciprocity, Open Graph and Twitter tags, the screenshot gallery, filters, footer and license. `tests/seo.test.mjs` covers the crawler metadata and fails when a page URL, canonical or sitemap entry drifts. Scripts in `scripts/` and tests in `tests/` target this repository root; no sibling repository, download resolver or videos are required. `uv.lock` and `package-lock.json` lock development dependencies.

## Languages

English is generated at `index.html`, Russian at `ru/index.html`, following the EGP directory layout. The header and footer have EN/RU switches. CSS, JavaScript and screenshots are shared through relative URLs, including when hosted under a subdirectory. Both pages use the same release downloads. The Russian page links to `features_ru.md`.

`npm run build` (or `uv run python tools/build.py`) builds both pages. `npm run build:check` checks both without writing. Both sources must declare the same version and retain all nine section headings. Russian headings are mapped to stable section identifiers in `tools/localization.py`, which also contains the Russian interface labels. Search feedback, accessible labels, screenshot captions, metadata and preview labels are localized. The EGP preview behavior is shared by both pages.

## CI

`.github/workflows/ci.yml` runs on every push, pull request and manual dispatch on Windows with uv, Python 3.13, Node.js 26 and locked dependencies installed by `uv sync --locked --group dev` and `npm ci`.

The job runs `npm run check`: generated EN/RU pages must match their Markdown sources, Ruff/ESLint/Stylelint and formatting must pass, local resources and anchors must exist, and the site tests must pass. CI checks the committed HTML without rebuilding it first, so a forgotten local rebuild fails the check. Run `npm run build` before committing content changes, and `npm run check` for the same checks locally. GitHub Actions starts after the commit is pushed to GitHub; a local commit alone does not start CI.

`.gitattributes` enforces LF for text files even when Windows Git has `core.autocrlf=true`, matching Prettier's `endOfLine: lf`. Images and fonts remain binary.
