# Releasing MarkLens

The extension ID is `yeshandev.marklens-reader` (publisher `yeshandev`) and its display name is **MarkLens Reader**. The Marketplace requires both the `name` and the `displayName` in `package.json` to be unique across all publishers, and another extension already uses `marklens` and "MarkLens". If `vsce publish` says an extension "already exists in the Marketplace", one of the two is taken.

The Marketplace page (the Overview tab) comes from `MARKETPLACE.md`, which `npm run package` passes to `vsce --readme-path`; `README.md` is the GitHub page and isn't packaged. Keep `MARKETPLACE.md` short, and use absolute `https://raw.githubusercontent.com/…/main/…` URLs for its images, so they have to be pushed to `main` before the release. The demo GIF is `media/screenshots/demo.gif`.

Pushing a tag `vX.Y.Z` that matches the `version` in `package.json` runs [release.yml](../.github/workflows/release.yml). The workflow:

1. Type-checks, runs the unit tests and builds the VSIX.
2. Creates the GitHub release for the tag (notes come from `CHANGELOG.md`) and attaches the VSIX. If the release already exists, it replaces the VSIX.
3. Publishes to the VS Code Marketplace when Trusted Publishing is set up (or a `VSCE_PAT` secret exists).
4. Publishes to Open VSX if the `OVSX_PAT` secret is set.

Store uploads use `--skip-duplicate`, so re-running a release is safe.

## One-time setup

### VS Code Marketplace: Trusted Publishing (recommended, no token)

GitHub Actions signs in to the Marketplace with OpenID Connect, so no Azure DevOps organization or token is involved. Microsoft is retiring the global Azure DevOps tokens the Marketplace used to need.

1. Open <https://marketplace.visualstudio.com/manage>, choose the `yeshandev` publisher, then **Trusted Publishing** › **Create**:
   - Policy name: `github-release`
   - Repository owner: `PasinduYeshan`
   - Repository: `marklens`
   - Workflow: `release.yml`
   - Environment: leave empty
2. Turn it on for the workflow:
   ```bash
   gh variable set MARKETPLACE_TRUSTED_PUBLISHING --body true --repo PasinduYeshan/marklens
   ```
3. Publish the latest tag. Go to **Actions › Release › Run workflow** and enter the tag (for example `v0.2.1`), or run:
   ```bash
   gh workflow run release.yml --repo PasinduYeshan/marklens -f tag=v0.2.1
   ```

### VS Code Marketplace: token (alternative)

Use this only if Trusted Publishing isn't available to you. You need an Azure DevOps personal access token with Organization **All accessible organizations** and the scope **Marketplace › Manage**, created with the same Microsoft account that owns the publisher. Store it with:

```bash
gh secret set VSCE_PAT --repo PasinduYeshan/marklens
```

The sign-in error `AADSTS16000 … does not exist in tenant 'Microsoft Services'` comes from the Azure Marketplace sign-in (app `0a2057a8-…`), which turns away personal Microsoft accounts that aren't members of its tenant. It isn't the VS Code Marketplace's own sign-in. Use the Trusted Publishing steps above instead.

### Open VSX (optional; used by VSCodium, Cursor, Windsurf and Gitpod)

1. Sign in at <https://open-vsx.org> with GitHub, link an Eclipse account, and sign the Publisher Agreement (you're prompted on your profile page).
2. Create an access token under **Settings › Access Tokens**.
3. Create the namespace once:
   ```bash
   npx ovsx create-namespace yeshandev -p <token>
   ```
4. Store the token:
   ```bash
   gh secret set OVSX_PAT --repo PasinduYeshan/marklens
   ```

## Publishing a version

1. Update `version` in `package.json` and add a `## X.Y.Z` section at the top of `CHANGELOG.md`.
2. Commit, then tag and push:
   ```bash
   git tag -a vX.Y.Z -m "MarkLens X.Y.Z"
   git push origin main vX.Y.Z
   ```
3. Follow the run under **Actions › Release**. The Marketplace takes a few minutes to verify a new version before it appears.

If a tag was released before store publishing was set up, publish it with the current workflow instead of making a new version:

```bash
gh workflow run release.yml --repo PasinduYeshan/marklens -f tag=vX.Y.Z
```

## After the first Marketplace release

VSIX builds used the IDs `marklens.marklens` (before 0.2.1) and `yeshandev.marklens` (0.2.1 and 0.2.2). Remove those copies so their commands don't clash with the Marketplace one, then install from the store:

```bash
code --uninstall-extension marklens.marklens
code --uninstall-extension yeshandev.marklens
code --install-extension yeshandev.marklens-reader
```

## Renewing tokens

Trusted Publishing has nothing to renew. A `VSCE_PAT` or `OVSX_PAT` token expires; when publishing fails with a 401, create a new one and set the secret again.
