# D'Stemmer website

A standalone React, TypeScript, and Vite recreation of the D'Stemmer website.
The project keeps its own source, dependencies, and image assets, separate from
the original static site.

## Develop and build

```sh
npm install
npm run dev
npm run build
npm run preview
```

The deployable static site is written to `dist/`.

## Publish with GitHub Pages

Copy the **contents** of this folder into the root of the publishing repository
and push them to its `main` branch. The included GitHub Actions workflow builds
the app and publishes `dist/` to GitHub Pages. In the publishing repository,
select **Settings → Pages → Build and deployment → GitHub Actions**.

Vite uses relative asset paths so the site works at either a custom domain or a
repository subpath. The pages are published at `/`, `/media/`, and `/om-oss/`;
directory index files keep these clean URLs compatible with GitHub Pages
without a client-side routing fallback.

## Colors

Change the palette in `src/styles/colors.css`. The site styles consume these
CSS custom properties rather than defining colors in individual components.

## News content

Add entries to `src/content/news.ts` as `NewsArticle` objects. Each article has
a `title`, `body`, and publication timestamp; `media` and `expirationDate` are
optional. `createNewsArticle()` fills an omitted `publishedAt` with the build
timestamp, and expired articles are excluded from the news list. Use ISO 8601
timestamps for publication and expiration dates.

The article model and display are separated from the page so the content source
can later be replaced with a CMS adapter without changing the news presentation.
