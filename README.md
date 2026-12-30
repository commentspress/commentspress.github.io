# CommentsPress website

The home page and documentation of [CommentsPress](https://github.com/funktechno/CommentsPress), built with [Hugo](https://gohugo.io/).

## Working on it

```bash
hugo server
```

The documentation is in `content/docs/`, one file per page. The home page is `layouts/home.html`. Pictures go in `assets/img/` and are taken at 1.5 times their size on the page, so text in them stays sharp.

Before pushing, check that every link works:

```bash
hugo --minify --baseURL http://localhost/
node scripts/check.mjs public http://localhost/
```

The pages describe what the current release does. Try an example before adding it.

## Publishing

A push to `main` on GitLab builds the site and puts it on GitLab Pages, where only members of the project can open it.

On GitHub the same push publishes to GitHub Pages, but only while the repository is public. Under **Settings**, **Pages**, the source has to be **GitHub Actions**.
