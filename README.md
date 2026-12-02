# Portfolio site

A static site: `index.html` (layout and styles), `data/site.js` (all content) and `media/` (images and video). No build step.

## Add, hide or feature a project

Everything lives in the `projects` list in `data/site.js`. Each project has:

| Field | What it does |
|---|---|
| `show` | `true` puts it on the site, `false` hides it |
| `featured` | `true` gives it a large row under "Selected work"; `false` puts it in the "More projects" grid |
| `visibility` | `public`, `private` or `fork`. Sets the label on the card |
| `repo`, `url` | Links. Leave `repo` empty for private repos |
| `media` | The feature image or video (below) |

Projects appear in the order they are listed.

To add a new project, copy an existing block in `projects`, give it a new `id` and edit the text.

## Feature image or video

Put the file in `media/` and point the project at it:

```js
"media": { "type": "image",   "src": "media/clu-insights.jpg", "alt": "What the picture shows" }
"media": { "type": "video",   "src": "media/demo.mp4", "poster": "media/demo.jpg", "alt": "..." }
"media": { "type": "youtube", "src": "https://youtu.be/VIDEO_ID", "alt": "..." }
```

Add `"fit": "contain"` for logos that should not be cropped. Images display at 16:10, so 1600x1000 works well. Keep videos short and under about 10 MB (MP4/H.264). A project with no media shows its initials.

## Resume and LinkedIn

In `person`, set `resumeUrl` (for example `media/resume.pdf` after copying the PDF in) and `linkedin`. Both buttons stay hidden while empty.

## Host on GitHub Pages

1. Create a repo (for example `allaboutduncan.github.io`, or any name) and push this folder to it.
2. Repo Settings, Pages, "Deploy from a branch", branch `main`, folder `/ (root)`.

## Self-host with Docker

```sh
docker compose up -d      # http://localhost:8080
```

The compose file mounts the folder read-only, so edits appear on refresh. `Dockerfile` builds a self-contained image instead if you prefer that.

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder.
