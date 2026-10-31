# Our Movie Collection

A small static catalog for GitHub Pages.

## Files
- `index.html` — website page
- `style.css` — responsive styling
- `app.js` — live search, sorting, and duplicate detection
- `movies.json` — inventory imported from the uploaded CSV
- `favicon.svg` — simple site icon

The source CSV's **Format** column was intentionally discarded. The remaining columns (`Title`, `Edition / Notes`, and `Location (photo)`) were retained. Imported 171 titled rows.

## Publish on GitHub Pages
1. Create a GitHub repository named `dvd-collection`.
2. Upload the contents of this folder to the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Once published, visit `https://YOUR-GITHUB-USERNAME.github.io/dvd-collection/`.

## Updating
Edit `movies.json`, commit, and push. GitHub Pages republishes automatically.

## Notes
This is a read-only static catalog: both phones see the same published list, but adding or correcting a title requires updating `movies.json` and pushing the change to GitHub. GitHub Pages websites are public by default; do not store private information here. No external libraries, APIs, backend, or database are used.
