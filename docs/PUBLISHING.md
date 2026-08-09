# Publishing `@get-air/simkl`

## One-time npm setup

The package is currently unpublished. A maintainer with access to the `@get-air` npm scope must bootstrap it once:

1. Run `npm login` locally.
2. From this repository, run `pnpm install --frozen-lockfile && pnpm run ci`.
3. Run `npm publish --access public` to create `@get-air/simkl` on npm.
4. Open the package settings on npmjs.com and add a GitHub Actions trusted publisher with:
   - Organization or user: `get-air`
   - Repository: `simkl`
   - Workflow filename: `publish.yml`
   - Environment: leave blank

After trusted publishing is configured, do not add an `NPM_TOKEN` repository secret. The workflow uses GitHub OIDC and publishes provenance.

## Release

1. Update and commit the package version.
2. Push the commit and confirm CI passes.
3. Publish a GitHub release whose tag is exactly `v<package version>`, such as `v0.1.0`.

Publishing the release runs `.github/workflows/publish.yml`, repeats all checks, and publishes the package to npm.
