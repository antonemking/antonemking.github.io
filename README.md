# Antone King's personal site

A small, content-led Jekyll site deployed through the existing GitHub Pages workflow. The custom layouts use the existing Jekyll/Minima dependency set. No JavaScript framework, build service, or analytics. Display, text, and mono faces are self-hosted OFL fonts (Instrument Serif, DM Sans, JetBrains Mono) with system fallbacks.

## Local development

Use Ruby 3.1 (the version in `.github/workflows/pages.yml`) and Bundler:

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

Open `http://127.0.0.1:4000`. For a production build:

```sh
JEKYLL_ENV=production bundle exec jekyll build
```

The workflow deploys pushes to `main`. A local branch/build does not publish anything.

## Content

- `index.md`: personal introduction. The home layout is a single column: that line, social links, the writing list, then the project directory.
- `_posts/`: dated Markdown posts. Preserve existing dates/permalinks when editing published writing.
- `blog.md`: Writing archive, retaining its original `/blog/` URL.
- `_data/writing.yml`, `_includes/writing-list.html`: the same curated writing titles and links on Home and Writing.
- `projects.md`, `projects/`: redirects for bookmarked project URLs; SamSeesSheep goes directly to GitHub and the other routes return to the homepage project directory.
- `_data/projects.yml` lists projects on the homepage. Use `url` for a local page and `external_url` for a verified public destination. Entries without either stay plain text.
- `library.html`, `_data/books.yml`: reading list, grouped by reading status; only confirmed books are listed.
- `_layouts/`, `assets/css/style.scss`: accessible layouts and responsive styling.

Add posts using `YYYY-MM-DD-title.md`, with `layout: post`, a title, and a date in front matter. The RSS feed updates automatically. Add entries to `_data/writing.yml` to change the curated writing list on both Home and Writing.

## Grimace One

`/grimace/` is a static project page. Only the visitor's local process runs inference. The model stays outside the website repository and is available by request.

The 23-second hero combines the Grimace One flashlight footage and response map with tracking overlays and the original Twitter filmstrip. The inset counts the sheep in focus. On small screens, the caption repeats that count using the frame changes in `_data/grimace_focus.json`. Update that file with the 720p and 1080p exports and the poster at 2.1 seconds. The caption links to the final scene’s attribution in `grimace/credits.md`. Reduced-motion and data-saver visitors can start the film using the video controls.

Edit `grimace/setup.txt` to change the coding assistant prompt. Jekyll includes the same text on the project page so visitors can read or copy it without another request.

To reproduce the example, copy `grimace/serve.py`, `grimace/compose.yaml` and `grimace/sheep.jpg` to a separate directory with the private `grimace.onnx` export. Follow the page instructions there. The sample is a square frame from the public Grimace One demo. The response in `_data/grimace.json` drives both the static SVG overlay and `/grimace/example.json`. Refresh them together when changing the sample.

## Project status and privacy

Pixel Lab is described as a **local prototype**. Its source, private image/label bundle, and model export have not been copied into this repository. The farm rover is an early personal exploration, with no autonomous or field-performance claims. No private plans, CAD, datasets, or results are included.

Before adding a public Pixel Lab demo:

1. Choose a sample image and label bundle explicitly cleared for public sharing. Verify provenance and license; do not assume a local training photo is publishable.
2. Decide whether to publish the small model export or create a separate demonstration model. A model trained on one image is a learning exercise, not validated field performance.
3. Package the HTML, Python helper, seven lessons, and approved assets under one demo directory; remove paths into the private source checkout.
4. Verify the pinned Pyodide and CodeMirror CDN resources, record third-party licenses, and test slow-network/error states. The demo needs network access for its runtime unless those dependencies are vendored.
5. Check keyboard interaction, small-screen layout, first-load time, and every lesson in a clean browser. Link the demo only after those checks pass.

The production site contains no dead demo buttons or localhost links. `/contact/` uses the email and social accounts already present in `_config.yml`. The barn portrait remains at `assets/images/antone-king.jpg`; the homepage no longer places it beside the introduction.

## Updating the Library

Replace the empty list in `_data/books.yml` with confirmed entries:

```yaml
- title: "Book title"
  author: "Author name"
  status: reading # reading, finished, or to-read
  note: "Optional personal note."
```

The Library groups books by reading status. Empty Read and Up next sections are hidden.

## Portfolio review (local only)

Build with _config.yml,_config.review.yml to include local-only Pixel Lab and original Mya visualization links. Production builds use _config.yml alone; no localhost demo links are emitted.

- _data/writing.yml lists the SamSeesSheep paper and “The Queries You’ll Never See” article.
- writing/sam-sees-sheep.md introduces the user's existing AI-assisted research write-up, explicitly not formally published or peer-reviewed.
- Sam images/PDF are unchanged copies from the public antonemking/SamSeesSheep repository. Source/provenance is recorded in the external review handoff.
- The Mya trace inspector consumes a controlled actual harness run with a scripted model and one real file-read tool. It does not call a provider or replay tools. Example input and model output are fixtures; timings are not performance evidence.
- Original Pixel Lab source, datasets, labels, and trained exports stay outside this site. A public demo still needs approved data provenance and self-contained packaging.
