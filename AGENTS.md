# `@get-air/simkl` repository guidance

- This repository contains exactly one publishable package: `@get-air/simkl`.
- Keep it independent. Do not add a `packages/` directory, sibling workspace packages, or unrelated Get Air packages.
- `pnpm-workspace.yaml` is intentionally constrained to `packages: ["."]`; it exists only to hold pnpm's dependency-build allowlist and must never include another package path.
- Use published package versions for any `@get-air/*` dependencies; never use `workspace:` links.
- This library uses Effect. Follow current [Effect documentation](https://www.effect.website/) and the local `effect-best-practices` skill.
- Keep the package root (`@get-air/simkl`) Promise-based and free of Effect values in normal usage. Keep the Effect-native client, services, schemas, Layers, and errors under `@get-air/simkl/effect`.
- The Promise API must be a thin boundary over the Effect implementation. Convert access tokens, `Option` metadata, and typed failures at that boundary; never duplicate endpoint behavior.
- Use `@get-air/http` and `@get-air/cache` for new shared transport/cache integration. Preserve the existing fetch and persistent-cache adapters for compatibility.
- Add matching tests whenever either public surface changes so Promise and Effect behavior cannot drift.
- `act` is installed locally. Run `pnpm ci:act` to execute the GitHub Actions CI job before pushing workflow or build changes.
- If Docker access is unavailable on this machine, start `podman.socket` and set `DOCKER_HOST=unix:///run/user/1000/podman/podman.sock` for the `act` command.
- Maintain this repository's own CI and npm trusted-publishing workflows. CI must type-check, test, build, and inspect the package tarball.
- npm releases use GitHub Actions OIDC with provenance. Do not add a long-lived `NPM_TOKEN` after trusted publishing is configured.
