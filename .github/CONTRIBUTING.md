# Contributing

## Where does my change belong?

- **Detection, providers (supported sites) and the engine** live in
  [llm-wait-injector](https://github.com/SalvadorCorreia/llm-wait-injector).
  Contribute there; see its CONTRIBUTING.md. This repository only picks the
  changes up through the `core/` submodule.
- **The template itself** (example payload, popup, tooling, CI) lives here.

## Workflow

```bash
git submodule update --init
npm ci
npm run check
```

- Keep each pull request, and each commit, to one logical change. Every
  commit should pass `npm run check`.
- Write commit messages in the
  [Conventional Commits](https://www.conventionalcommits.org/) style:
  `fix(menu): ...`, `feat(payload): ...`, `ci: ...`, `docs: ...`.
- If you update the `core/` submodule, run `npm run sync-manifest` and commit
  the manifest in the same commit.
- `webExt.ignoreFiles` in `package.json` is an allow-list: only the files it
  names with `!` are packaged. Add new runtime files outside `menu/` and
  `payload/` there.
