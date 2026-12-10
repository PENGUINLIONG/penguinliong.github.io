# liong.work

Personal homepage of [Rendong Liang](https://liong.work) (PENGUINLIONG).

The site is plain static HTML, CSS and JavaScript — no framework, no build step,
no Node.js, no server-side rendering. Page content lives in Markdown files and
is fetched and rendered in the browser by a vendored [marked](https://github.com/markedjs/marked) build.

## Structure

```
index.html              page shell, profile sidebar and section containers
content/
  about.md              About section
  projects.md           Projects section
  publications.md       Publications section
assets/
  css/style.css         styles (automatic light/dark theme)
  js/main.js            Markdown rendering, theme toggle, nav highlighting
  vendor/marked.min.js  Markdown parser (vendored, MIT)
scripts/deploy.sh       publishes the site to the gh-pages branch
CNAME                   custom domain (liong.work)
```

## Editing content

- Sections render from `content/*.md`. Edit the Markdown and reload the page.
- Every `###` heading starts a new card (project or publication). The heading
  text is usually a link, `<span class="meta">…</span>` adds the small tag on
  the right, and `<span class="me">…</span>` highlights an author name.
- To add a section, add a `<section>` with a `data-md="content/xxx.md"` container
  in `index.html`, plus the Markdown file itself.
- A publication can carry a teaser thumbnail: put
  `<p class="teaser"><a href="…"><img src="assets/teasers/….webp" alt="…"></a></p>`
  directly under its `###` heading; the entry then lays itself out as a two-column card.

## Local preview

Fetching Markdown needs HTTP, so opening `index.html` via `file://` will not
work. From the repository root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

GitHub Pages serves the `gh-pages` branch. Publish the current commit with:

```bash
scripts/deploy.sh
```

The script copies the static site into a temporary worktree of `gh-pages`,
commits it and pushes. There is no build step; what is in the repository is
exactly what visitors get.
