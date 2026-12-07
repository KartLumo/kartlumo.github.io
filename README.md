# KartLumo

KartLumo is a trilingual karting safety education website by Hasan Habibzada. The source is plain HTML, CSS and JavaScript.

## Run and publish

Extract the archive and open `index.html` to preview the site. Serve the directory over HTTP to test video and WebVTT captions, because browsers may restrict local caption requests on `file:` pages. For example, from the extracted folder run `python -m http.server 8000` and open `http://localhost:8000/`.

For GitHub Pages, upload the extracted contents to the repository root, including `.nojekyll`. Select the branch and root in GitHub Pages settings. All local paths are relative and work from project or custom-domain URLs. The site needs no build step, account system or backend.

## Edit site content

- `index.html` contains the page structure and initial English copy.
- `assets/content.js` contains categories, lesson titles and descriptions, language strings, photos, contact and impact figures.
- `assets/styles.css` contains colors, typography and layout. Hero photography is by [Alef Morais on Unsplash](https://unsplash.com/photos/go-kart-racer-speeds-down-the-track-at-night-QPDg4yYxm14). The thumbnail circuit drawings are schematic illustrations. The stock hero does not depict the founder or Baku Karting & Event Center.
- `assets/media/` is the suggested destination for approved photos, logos, MP4s, captions and documentation. Create the folder if it is absent from the extracted archive.
- Use `?lang=en`, `?lang=az` or `?lang=ru` for a language-specific link. For example, `?lang=az#academy` links to the Azerbaijani Academy. The site remembers the visitor's choice when browser storage is available.

### Publish a lesson

This edition includes eight original MP4s in `assets/media/lessons/`. All eight use Azerbaijani and English on-screen text. The Russian interface supplies translated lesson titles and descriptions.

Add authentic files to `assets/media/`. In `academyLessons` in `assets/content.js`, set the lesson's `thumbnail` to a poster path if you have one, and replace `media: null` with an object such as:

```js
media: {
  kind: "video",
  src: "assets/media/safe-pass.mp4",
  captions: {
    en: "assets/media/safe-pass-en.vtt",
    az: "assets/media/safe-pass-az.vtt",
    ru: "assets/media/safe-pass-ru.vtt"
  }
}
```

Use valid WebVTT files and serve them from the same origin when possible. A direct external MP4 URL works in the same player. Cross-origin caption files require CORS. To embed a YouTube or Vimeo video, use `kind: "external"` and its public share URL. Host captions on the video platform for embeds and enable embedding there. Any other ordinary HTTPS video share link opens at its source. Add lessons by copying an entry, assigning a unique ID and number, and supplying the three localized titles and descriptions. Supply only approved, published videos in `media`.

### Add project materials

Set `facility.photo`, `facility.logo`, `facility.documentation`, `founderPhoto` and `contactEmail` once approved assets and a project inbox are available. The facility website is editable in the same file. Use accurate photos from the project for the facility and founder sections.

Baku Karting & Event Center's venue description and logo source are its [official club page](https://baku-karting.az/bizim-club/). The project photos and the first-person founder account were supplied by Hasan Habibzada. The daily viewing range in the founder account is his estimate.

Each impact figure needs a numeric `value`, `verified: true` and a recorded `source` describing where the value was verified. Until all three are supplied, the dashboard displays a verification status for the metric. The category total reads from the Academy catalogue.
