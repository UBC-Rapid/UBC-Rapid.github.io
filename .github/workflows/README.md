# GitHub Actions

## Sync exotic materials from sheet (`sync-materials.yml`)

Updates the Exotic Materials page from the team's Google Sheet. 
As of 12/26, it never commits to `main` directly; it opens a pull request for review.

### How to run it
1. Go to the **Actions** tab → **Sync exotic materials from sheet**
2. Click **Run workflow** → **Run workflow**
3. When it finishes, open the pull request it created (branch `auto/materials-sync`)
4. Check it locally (`npm start` → Exotic Materials page), then merge

### What it does
1. Downloads the Google Sheet as a CSV
2. Runs `scripts/sheet-to-materials.js`, which:
   - turns each row into an entry in `src/data/materials.json`
   - downloads any Google Drive photos into `public/images/ExoticMaterialsPhotos/`
3. Opens (or updates) a PR, but only if something actually changed

### Adding a material to the sheet
Required columns: **Title, Material, General Properties, Applicability, 3D Printing**, plus a photo.

For the photo, fill in **one** of these:
- **Image Link**: a Google Drive link, shared as **"Anyone with the link can view"**. Use JPG or PNG, not iPhone HEIC.
- **Image Filename**: a photo already in `public/images/ExoticMaterialsPhotos/` (e.g. `TPU.jpg`). Check the spelling, since a typo shows a broken image.

Optional: Author, Date Completed, Card Zoom, Card X/Y Offset, Popup Image Position, ID.

### If a material is missing from the PR
Open the workflow run in the Actions tab and expand **Convert CSV to materials.json**. It lists every row it skipped and why (missing column, photo not shared, etc.).

### Testing locally (no Action needed)
1. In Google Sheets: **File → Download → CSV**, save it to the repo root as `materials.csv`
2. Run `node scripts/sheet-to-materials.js materials.csv src/data/materials.json`
3. Run `npm start` and check the Exotic Materials page
4. Don't commit `materials.csv`
