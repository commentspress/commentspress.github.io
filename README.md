# CommentsPress website

The home page and documentation of [CommentsPress](https://github.com/commentspress/CommentsPress), built with [Hugo](https://gohugo.io/).

## Working on it

```bash
npm ci
npm run previews
hugo server
```

`npm run previews` builds the React and Vue previews from `previews/` into `static/previews/`. They run the files in `components/`, which are also the ones the pages show. Run it again after changing one.

The documentation is in `content/docs/`, one file per page. The home page is `layouts/home.html`. Pictures go in `assets/img/` and are taken at 1.5 times their size on the page, so text in them stays sharp.

Before pushing, check that every link works. If you changed a component, try it on a real install too, by setting `HOST` in `components/commentspress.js`:

```bash
hugo --minify --baseURL http://localhost/
node scripts/check.mjs public http://localhost/
```

The pages describe what the current release does. Try an example before adding it.

## Publishing

A push to `main` on GitLab builds the site and puts it on GitLab Pages, where only members of the project can open it.

On GitHub the same push publishes to GitHub Pages, but only while the repository is public. Under **Settings**, **Pages**, the source has to be **GitHub Actions**.
