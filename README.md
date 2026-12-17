# Vantage

A news site built around charts and timelines. Plain HTML, no build step.

## Adding news

Edit **`stories.js`** only. The comment at the top explains each field. Each story has a chart (line or bar) and a list of dated events; the site-wide timeline is built from those events, and the newest story becomes the front-page lead.

## Live vote tally

`tally.js` holds the live count for a story whose chart is `{ type: "tally" }`. As each vote is cast, set that senator's `vote` (`"guilty"`, `"not guilty"` or `"abstain"`) and `time` (`"HH:MM"`), update `updated`, then commit and push. Open pages re-check the file every minute; GitHub Pages takes about a minute to publish, so readers see a vote 1–2 minutes after you push.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. The site appears at `https://<user>.github.io/<repo>/`.
