---
name: deploy-swa
description: Create an Azure Static Web App and wire up a GitHub Actions deploy pipeline for a repo (Vite/static front end, optional Azure Functions api/). Use when asked to host, deploy, or re-create a static web app on Azure, or when an existing SWA deploy pipeline fails or the resource was deleted.
---

# Deploy a repo to Azure Static Web Apps

Creates the SWA resource with `az`, stores its deployment token as a GitHub
Actions secret, and makes sure the workflow deploys with that token. Ask before
any step that creates billable resources or writes secrets; state defaults
(Free SKU, `eastus2`) and proceed if the user has already agreed.

## 0. Gather facts from the repo
- Build output dir (`vite.config.*` -> `dist`), app dir (usually `/`), api dir (`api/` if present).
- `staticwebapp.config.json` present? Existing `.github/workflows/azure-static-web-apps-*.yml`?
- `git remote -v` for the GitHub `owner/repo`.
- Env vars the API reads (`grep -rhoE "process\.env\.[A-Z_]+" api/src`); set them later with
  `az staticwebapp appsettings set`.

## 1. Azure login
`az account show`. If not logged in, the user must run `! az login` themselves
(it needs the browser). Notes:
- Run in the Claude Code prompt with the `!` prefix; a bare `!` in a separate PowerShell window is a parse error.
- If the account picker hangs or fails with MFA (AADSTS50076), use
  `az login --tenant <tenant-id> --use-device-code`.
- `az account list -o table`: if empty, the subscription is gone/expired; the user must create one in the portal.
- Pick the subscription: `az account set -s <id>`.

## 2. Create the resource
```
az provider register -n Microsoft.Web --wait      # needed on fresh subscriptions
az group create -n <app>-rg -l eastus2
az staticwebapp create -n <app> -g <app>-rg -l eastus2 --sku Free
```
Do not pass `--source`/`--login-with-github`; the pipeline below handles deploys.
Regions: westus2, centralus, eastus2, westeurope, eastasia. Note the
`defaultHostname` from the output.

## 3. Deployment token -> GitHub secret
```
az staticwebapp secrets list -n <app> -g <app>-rg --query properties.apiKey -o tsv | tr -d '\r\n' | gh secret set <SECRET_NAME> -R <owner>/<repo>
```
- Pipe straight into `gh secret set` so the token never prints. Writing secrets
  may be blocked by the permission classifier; if so, give the user the command
  to run with `!`, or have them add an allow rule via `/permissions`
  (`Bash(gh secret set:*)`). Do not try to work around a denial.
- Reuse the secret name already referenced in the existing workflow so the workflow need not change. For a new workflow use `AZURE_STATIC_WEB_APPS_API_TOKEN`.
- `gh` needs `gh auth login` (user runs it). On Windows Git Bash add `/c/Program Files/GitHub CLI` to PATH.
- Verify with `gh secret list` (check the updated timestamp).

## 4. Workflow
Use `.github/workflows/azure-static-web-apps.yml`:
```yaml
name: Azure Static Web Apps CI/CD
on:
  push: { branches: [main] }
  pull_request: { types: [opened, synchronize, reopened, closed], branches: [main] }
jobs:
  build_and_deploy_job:
    if: github.event_name == 'push' || (github.event_name == 'pull_request' && github.event.action != 'closed')
    runs-on: ubuntu-latest
    name: Build and Deploy Job
    permissions:
      contents: read
    steps:
      - uses: actions/checkout@v4
      - uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          repo_token: ${{ secrets.GITHUB_TOKEN }}
          action: upload
          app_location: "/"
          api_location: "api"      # omit if no api
          output_location: "dist"
  close_pull_request_job:
    if: github.event_name == 'pull_request' && github.event.action == 'closed'
    runs-on: ubuntu-latest
    name: Close Pull Request Job
    steps:
      - uses: Azure/static-web-apps-deploy@v1
        with:
          azure_static_web_apps_api_token: ${{ secrets.AZURE_STATIC_WEB_APPS_API_TOKEN }}
          action: close
```
**Pitfall:** Azure's portal-generated workflows include OIDC steps
(`id-token: write`, `@actions/core` getIDToken, `github_id_token:`). These fail
with "No matching Static Web App was found or the api key was invalid" when the
app was created via CLI and isn't linked to the repo (`az staticwebapp show`
-> `repositoryUrl: null`). Remove them and deploy with the plain token.

## 5. Deploy and verify
```
git commit --allow-empty -m "Trigger deploy" && git push origin main
gh run list -L 1                       # wait for completion
gh run view <id> --log-failed          # on failure
curl -s https://<defaultHostname>/ | grep -i "<title>"
```
A 200 with a `<title></title>` and Azure's placeholder CSS means the app has not
deployed yet (placeholder page), not that it works. Then smoke-test an `/api/...`
route from the app. Only commit the workflow file; leave unrelated working-tree
changes alone.

## 6. Follow-ups to mention
- Custom domains must be re-added in the portal (Custom domains blade).
- App settings for the API: `az staticwebapp appsettings set -n <app> --setting-names K=V`.
- Free tier needs no cost, but Azure may require a payment method on the subscription.

## Kit notes (sites generated by site-kit)
- The workflow from step 4 is already in `.github/workflows/azure-static-web-apps.yml` (no `api/` by default; add `api_location` only if one exists). Skip step 4 unless it is missing.
- A new site starts as a local-only git repo (`git init -b main`, no commit). Order that worked: commit, `gh repo create <name> --private` (confirm visibility first), create the Azure resources, set the secret, then `git push -u origin main` so the first push triggers the deploy.
- `ref/` is gitignored: raw reference images and uncompressed footage stay local.
- `staticwebapp.config.json` already sets `.mp4` to `video/mp4`. Without it SWA serves `application/octet-stream`, which Safari/iOS can refuse.
- Smoke test every URL you care about (`/`, `/shop`, `/video/hero.mp4`). In Git Bash, a bare `/path` argument to `curl -w` gets mangled by path conversion, so build full `https://host/path` URLs in a variable.
- The default CSP blocks anything not self-hosted. Adding a payment link, embed or analytics means widening it deliberately.
