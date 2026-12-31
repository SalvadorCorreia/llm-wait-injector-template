# [Your Extension Name]

A quick-start template for browser extensions that show custom content while
an LLM chat site is generating a response. It is powered by the
[llm-wait-injector](https://github.com/SalvadorCorreia/llm-wait-injector)
engine, included as a Git submodule in `core/`.

## Setup

1. Click **Use this template** on GitHub to create your own repository.
2. Clone it and fetch the core engine:

   ```bash
   git submodule update --init
   npm ci
   ```

3. Make it yours:
   - `manifest.json`: set `name`, `description` and `version`, and replace
     the placeholder Firefox add-on ID in `browser_specific_settings.gecko.id`
     with your own (for example `my-extension@example.com`).
   - `icons/`: replace the images. The manifest expects 16, 48 and 128 pixel
     PNGs.
   - `LICENSE`: replace it if MIT does not suit you. The core in `core/` keeps
     its own license.

## Development

This repository is your workspace; the engine stays isolated in `core/`.

- `payload/`: edit `index.js` and `style.css`. `window.LLMPayload.mount(container, theme)`
  is called when a response starts and `unmount()` when it ends.
- `menu/`: the toolbar popup. Add your payload's settings under
  "Payload Settings". The provider list comes from the core.
- `manifest.json`: never edit the core's `content_scripts` entry by hand. Run
  `npm run sync-manifest` instead (see below). Your own scripts in that entry
  are kept, after the core's.

Use promise-based extension APIs (`await chrome.storage.local.get(...)`), not
callbacks: Firefox's `browser.*` namespace does not accept callbacks.

```bash
npm run check    # manifest sync, ESLint, Prettier and web-ext lint
npm run build    # package the extension into web-ext-artifacts/
```

To try the extension:

- **Chrome/Edge:** open `chrome://extensions/`, enable "Developer mode", click
  "Load unpacked" and select this folder.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click "Load
  Temporary Add-on" and select `manifest.json`.

## Updating the core engine

Dependabot opens a pull request when the core has new commits. To update by
hand:

```bash
git submodule update --remote core
npm run sync-manifest
npm run check
```

Read the core's [CHANGELOG](https://github.com/SalvadorCorreia/llm-wait-injector/blob/main/CHANGELOG.md)
before merging: it lists the changes extensions must make.

## Continuous integration and releases

- `.github/workflows/ci.yml` runs `npm run check` and `npm run build` on every
  push and pull request, and lints the workflows themselves.
- `.github/workflows/release.yml` publishes a GitHub release with the packaged
  extension when you push a tag matching the manifest version:

  ```bash
  git tag v1.0.0 && git push origin v1.0.0
  ```

  Uploading to the Chrome Web Store and addons.mozilla.org stays manual.

`npm audit` currently reports advisories in `web-ext`'s own dependencies. They
are denial-of-service issues in HTML parsing, reachable only while
`web-ext` lints this repository's own files, and nothing from them ships in
the extension. No `web-ext` release fixes them yet; Dependabot will propose
the update when one does.

## License

This template is provided under the [MIT License](LICENSE). The core engine
in `core/` keeps its own license.
