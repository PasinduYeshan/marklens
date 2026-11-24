# Releasing MarkLens

The extension ID is `yeshandev.marklens` (publisher `yeshandev`).

Pushing a tag `vX.Y.Z` that matches the `version` in `package.json` runs [release.yml](../.github/workflows/release.yml). The workflow:

1. Type-checks, runs the unit tests and builds the VSIX.
2. Creates the GitHub release for the tag (notes come from `CHANGELOG.md`) and attaches the VSIX. If the release already exists, it replaces the VSIX.
3. Publishes to the VS Code Marketplace if the `VSCE_PAT` secret is set.
4. Publishes to Open VSX if the `OVSX_PAT` secret is set.

Store uploads use `--skip-duplicate`, so re-running a release is safe.

## One-time setup

### VS Code Marketplace

1. **Publisher.** `yeshandev` exists at <https://marketplace.visualstudio.com/manage>.
2. **Azure DevOps organization.** Sign in at <https://dev.azure.com> with the **same Microsoft account** that owns the publisher, and create an organization if you don't have one. It can stay empty: it only issues the token.
3. **Personal access token.** In Azure DevOps, open **User settings** (the icon next to your avatar) › **Personal access tokens** › **New Token**:
   - Organization: **All accessible organizations**. A token limited to a single organization is rejected with a 401.
   - Scopes: **Custom defined** › **Show all scopes** › **Marketplace** › **Manage**.
   - Expiration: as long as you're comfortable with, for example 90 days. Note the date.
4. **Check the token locally** (optional). The command asks for the token:
   ```bash
   npx @vscode/vsce verify-pat yeshandev
   ```
5. **Store it in the repo.** The command asks for the token:
   ```bash
   gh secret set VSCE_PAT --repo PasinduYeshan/marklens
   ```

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

If a tag was pushed before the tokens existed, re-run that tag's release instead of making a new version:

```bash
gh run rerun <run-id> --repo PasinduYeshan/marklens
```

## After the first Marketplace release

VSIX builds from before 0.2.1 used the placeholder ID `marklens.marklens`. Remove that copy so its commands don't clash with the Marketplace one, then install from the store:

```bash
code --uninstall-extension marklens.marklens
code --install-extension yeshandev.marklens
```

## Renewing the token

Marketplace tokens expire. When publishing fails with a 401, create a new token (step 3) and run `gh secret set VSCE_PAT` again.
