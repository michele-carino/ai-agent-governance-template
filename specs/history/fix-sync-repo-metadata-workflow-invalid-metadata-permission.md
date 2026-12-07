# fix-sync-repo-metadata-workflow: Fix Invalid `metadata` Permission and Use `REPO_ADMIN_TOKEN`

- **Task ID:** `fix-sync-repo-metadata-workflow`
- **Slug:** `invalid-metadata-permission`
- **Status:** `archived`

## Goal
Fix the GitHub Actions workflow `.github/workflows/sync-repo-metadata.yml` so it passes GitHub Actions schema validation (removing the invalid `metadata: write` permission) and authenticates repository metadata/topic updates via `${{ secrets.REPO_ADMIN_TOKEN }}` with no credentials stored in the repository.

## Context & Constraints
- **Affected Modules:** `.github/workflows/sync-repo-metadata.yml`.
- **Architectural Constraints:** Keep `permissions:` limited to valid `GITHUB_TOKEN` permissions (`contents: read`). Never commit credentials or tokens into the repository; rely on `${{ secrets.REPO_ADMIN_TOKEN }}` configured by the operator in GitHub repository secrets.
- **System Dependencies:** GitHub Actions runner (`ubuntu-latest` with `gh` and `jq`), local verification harness (`just check`).
- **Sandbox Considerations:** GitHub Actions workflow execution itself can only be verified on GitHub after push; local verification runs `just check`.

## Acceptance Criteria
- [x] `.github/workflows/sync-repo-metadata.yml` removes `metadata: write` from `jobs.sync.permissions`, leaving only valid `contents: read`.
- [x] `.github/workflows/sync-repo-metadata.yml` sets `GH_TOKEN: ${{ secrets.REPO_ADMIN_TOKEN }}` instead of `${{ github.token }}`.
- [x] No credentials or hardcoded tokens exist in `.github/workflows/sync-repo-metadata.yml`.
- [x] `just check` passes.

## Out of Scope
- Modifying `.github/repo-metadata.json` or other workflows.
- Creating the `REPO_ADMIN_TOKEN` secret on GitHub (manual operator step).
