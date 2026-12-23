# CursorBeat

The source of my blog [blog.cursorbeat.dev](https://blog.cursorbeat.dev), built with [Gatsby](https://www.gatsbyjs.com), React and MDX.

## Run it locally

You need Node 26 (see `.nvmrc`) and Yarn 4 via [Corepack](https://github.com/nodejs/corepack).

```shell
yarn install
yarn develop    # development server on http://localhost:8000
yarn lint
yarn build      # production build in public/
yarn run run    # serves that build on http://localhost:9000
```

## Where to find what

| Path | Content |
| --- | --- |
| `content/blogPosts`, `content/tutorials` | Posts and tutorials in Markdown |
| `content/about.md` | About page, tagline and profile links |
| `content/impressum.md`, `content/privacy.md` | Legal pages |
| `src/templates`, `src/pages`, `src/components` | Pages and components |
| `src/styles` | Styles, the theme colors are in `src/styles/layout/__themes.js` |

## Deployment

Every push to the `source` branch builds the blog with GitHub Actions and publishes it to the `master` branch, which GitHub Pages serves.

## Found a mistake?

Please open an issue or a pull request. You are welcome to use the code, but please ask me before you republish texts or photos (see the [Impressum](https://blog.cursorbeat.dev/impressum/)).
