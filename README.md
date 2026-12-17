# The Bulletin

A news site built around charts and timelines. Plain HTML, no build step.

## Adding news

Edit **`stories.js`** only. The comment at the top explains each field. Each story has a chart (line or bar) and a list of dated events; the site-wide timeline is built from those events, and the newest story becomes the front-page lead.

The sample stories are fictional. Before going live, replace them and remove the "Sample data" note in the `index.html` header and footer.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`. The site appears at `https://<user>.github.io/<repo>/`.
