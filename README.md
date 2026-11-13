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

## Updating the catalog with Pages CMS

Pages CMS provides a browser-based editor to manage the movie catalog without directly editing JSON files.

### Getting started

1. **Visit Pages CMS**: Open [https://app.pagescms.org/](https://app.pagescms.org/) in your browser.

2. **Sign in with GitHub**: Click "Sign in with GitHub" and authorize Pages CMS to access your GitHub account.

3. **Select your repository**: Search for and select the `dvd-collection` repository.

4. **Select the branch**: Choose the `main` branch (the default production branch).

5. **Access the DVD Collection editor**: Once authenticated, Pages CMS will display the "DVD Collection" in the sidebar, showing a table-based editor for your movies.

### Editing movies

In the editor table, you can:

- **Title** — Edit the movie title (required field)
- **Edition / Notes** — Add or modify edition information (optional)
- **Location (photo)** — Update the location reference or photo reference (optional)

The `id` field is read-only and automatically maintained.

To add a new movie, use the "Add item" button at the bottom of the table. To remove a movie, select the item and use the delete option.

### Saving changes

- Changes are automatically saved to `movies.json` and committed to the `main` branch on GitHub.
- Each edit creates a new commit with your changes.
- GitHub Pages automatically republishes the website within seconds of each commit.

### Publishing to the website

Once you commit changes through Pages CMS:

1. GitHub Pages automatically detects the update to `main`.
2. The website rebuilds and publishes to `https://YOUR-GITHUB-USERNAME.github.io/dvd-collection/`.
3. After publishing completes, load or reload the website to fetch the latest catalog. Existing bookmarks keep working; the website address does not change.

To verify an update, add a movie in Pages CMS, wait for GitHub Pages to publish, then open or reload your existing bookmark and search for the title. Delete a movie, wait for the next publication, and reload again to confirm it no longer appears. If it does not, check that the latest Pages deployment has completed and reload the page.

## Manual updating

If you prefer, you can still edit `movies.json` directly:

1. Edit the file in your text editor or GitHub's web editor.
2. Commit and push your changes to the `main` branch.
3. GitHub Pages republishes automatically.

## Notes
This is a read-only static catalog: both phones see the same published list, but adding or correcting a title requires updating `movies.json` and pushing the change to GitHub. GitHub Pages websites are public by default; do not store private information here. No external libraries, APIs, backend, or database are used.
