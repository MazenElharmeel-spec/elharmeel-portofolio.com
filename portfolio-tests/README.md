# Portfolio browser tests

Five Playwright checks cover the live portfolio's title and sections, navigation, Arabic language persistence, theme switching, and contact links.

## Run locally

From this directory, with Node.js and npm installed, run

```sh
npm ci
npx playwright install chromium
npx playwright test
```

Open the HTML report with

```sh
npx playwright show-report
```

The default target is the published GitHub Pages site. To use a local server, set `BASE_URL` to its URL, including a trailing slash.

```sh
BASE_URL=http://localhost:8000/ npx playwright test
```

The suite was recreated from the provided test descriptions.
