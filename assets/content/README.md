# Veena Studios central content catalogue

Edit `assets/content/catalog.json` once for each book, novel, short story or comic. Upload its files at the URLs listed in the record. The shared library script renders each collection automatically when that page loads.

- `id`: unique stable record ID. `workId` can group separate editions, such as the written Roll Number 27 and its comic.
- `views`: mapping of the collections where the record should appear to numeric display-order values. Valid collection keys: books, ebooks, stories, comics. Do not add an entry to a collection unless it belongs there.
- `detailUrl`, `readUrl`, `downloadUrl`: existing root-relative routes. Keep original URLs stable. `downloadUrl` is optional, only for authorized actual downloadable files. In a multilingual work, link once to its edition-selection page.
- `availability`: preview, complete, series, editions, planned. Use planned for unreleased content; omit read/download URLs if unavailable.
- `chapters`: for the Prisoner of Time and Dur Kisne Kiya? chapter lists, add numbered title and URL once; story cards use an optional cover URL. Published chapter counts are derived automatically for records with a chapters array.
- `chapterCount` is for completed standalone PDFs with a known count. `pageCount` is used for comics.
- Books, Stories, eBooks and Comics have separate presentation layouts and one data source; the original reading pages and files remain in place.

GitHub Pages is static: updating this JSON and uploading assets then publishing the repository is the editor workflow. There is no public authenticated upload/admin dashboard. Current static HTML snapshots are retained for script-disabled visitors and temporary request failure; regenerate those snapshots when doing a full SEO/static export. Normal browsers fetch the current central JSON on each page load. Never publish a private draft or replace an unrelated PDF.

### Individual sharing
Each record must use a dedicated HTML page for `detailUrl` with its own canonical URL and Open Graph title, description and full cover URL; never use the raw PDF as `detailUrl`. Keep the PDF as `readUrl` and `downloadUrl`. Shelf Share buttons are generated automatically from the catalogue detailUrl. The shared share.js supports native sharing, clipboard copy and manual copy. Add the shared stylesheet/script and a title Share link to each new detail page, and update the sitemap. Static shelf fallbacks should be kept in sync.

For social previews, create a separate compressed JPEG in `/assets/share/` (ideally under 200 KB, full cover preserved) and use it in `og:image`, `og:image:type`, `og:image:width`, `og:image:height`, and `twitter:image`. Existing cover assets for website display remain unchanged.
