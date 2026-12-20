# Deploy TextLens to Cloudflare Pages

The production candidate is **textlens.lknzmzd.com**. Confirm that the hostname is free before adding it. The site is static and can run at the root of any HTTPS origin. It has no application server, database, API keys, analytics or user accounts.

## Connect GitHub

1. Open [Workers & Pages](https://dash.cloudflare.com/). Choose **Create application**, continue to **Pages** and select **Import an existing Git repository**.
2. Connect GitHub and allow access to the **lknzmzd/LKNZMZD-TEXTLENS** repository. Choose it in Pages.
3. Enter the settings below, then choose **Save and Deploy**. Allow dependency installation using the checked-in lockfile. No secrets are needed.

| Setting | Value |
| --- | --- |
| Project name | `lknzmzd-textlens` if available |
| Production branch | `main` |
| Framework preset | None |
| Root directory | Leave blank for the repository root |
| Build command | `npm run build:site` |
| Build output directory | `site-dist` |
| Environment variable for production and preview | `NODE_VERSION=24` |

The build checks TypeScript, creates the extension, validates its ZIP, assembles the separate article demo and copies only the website output into `site-dist/`. The extension uses `dist/`. Pointing Pages at that folder would omit the website.

Open the assigned pages.dev address. Git integration builds subsequent pushes to the production branch automatically. The Actions tests are separate from Pages builds. Use a pull request and a preview for future changes you want to test before production.

## Alternative for a direct upload project

Download [TextLens-Cloudflare.zip](https://github.com/lknzmzd/LKNZMZD-TEXTLENS/raw/refs/heads/main/downloads/TextLens-Cloudflare.zip) or run `npm ci`, `npm run build:site` and use the contents of `site-dist/`. The ZIP has `index.html` at its root. Choose **Direct Upload** for a separate, manually maintained Pages project. Use the Git method above for automatic updates. See the [direct upload guide](https://developers.cloudflare.com/pages/get-started/direct-upload/) before choosing a project type.

## Connect the subdomain

1. In the Pages project, open **Custom domains** and add `textlens.lknzmzd.com`.
2. Review the DNS record Cloudflare proposes. If another provider manages DNS, follow the Pages instructions for a CNAME from `textlens` to the actual pages.dev hostname assigned to this project. Associate the domain in Pages before creating an external record. Stop if a record already serves another app.
3. Wait for the domain to become active and verify HTTPS. Use the public domain for the store and hub only after verifying it.

## Connect the central hub

The TextLens header and footer already lead to [LKNZMZD](https://lknzmzd.xyz/). The separate hub can use the [catalog entry](../web/hub.json) or this link once the public URL works. Replace the hostname consistently if it changes.

```html
<a href="https://textlens.lknzmzd.com/">TextLens</a>
```

The product page handles installation, the demo and support. No browser extension ID, externally connectable API or cross-domain message bridge is necessary. A store URL can be added to the page after publication. Keep the ZIP option labeled for manual installation.

## Verify and recover

- Open the homepage, switch tools and try “Can we reschedule?” with Azerbaijani as the target. Check the link to the hub.
- Open `/demo/` directly, select a sentence and try Simplify. Confirm that `/guide/`, `/privacy/`, `/support/` and an unknown path return their expected content.
- Download `/downloads/TextLens-Chrome.zip` and compare its SHA-256 with the same deployment’s `/downloads/SHA256SUMS`. Check the root manifest and load the extracted extension in desktop Chrome.
- Verify that `_headers` is applied. The web demo uses local JS and CSS. Avoid injecting third-party scripts or automatic script rewrites into this project.
- If a deployment fails, inspect the Node version, root and output directory. For a live regression, restore the previous working deployment from Pages deployments and revert the faulty change in Git before the next build.

Official guides cover [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/), [build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/), [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) and [response headers](https://developers.cloudflare.com/pages/configuration/headers/).
