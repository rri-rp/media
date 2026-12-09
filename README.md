# OUTLIERS Media

Private review import candidate. The rendered website in `dist/` is based on the exact source tree served from the version 6 portfolio preview, source commit `e160f1d55b566b01e8640c05eeb731fecaa73f3d` in the private Sites repository. The accompanying files describe reproducibility and rights; the only runtime-file change removes eleven unused private Notion URLs from `dist/data.js`. The displayed design and content are unchanged.

## Run it

The deployed source is plain HTML, CSS, JavaScript, SVG and local media. It requires no Node packages, service keys, environment variables, database or compile step. Serve `dist/` from the root of any static site host. For local review with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8000/. Check Roster, World, First Day, and Studio. Use a host with MP4 range-request support for production playback. For a byte comparison run `sha256sum -c SHA256SUMS` (or `shasum -a 256 -c SHA256SUMS` on macOS). The archived site source has authored, editable frontend files; raw image layers, generator history and the separate game project are not runtime dependencies or bundled authoring assets.

## Repository handoff

Import the contents at the root of a branch based on the existing Media main, preserving its history. The private Sites revision is a provenance reference, not a commit in the Media repository. Do not import the private hosting config or link private design records from public documentation. Do not push this complete package to a public branch, open a public PR containing it, merge it, or deploy it publicly before the Director has approved the publication scope and all rights checks pass. See RIGHTS-REVIEW.md.
