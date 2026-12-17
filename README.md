# FlashHelper Landing Page

Static HTML/CSS/JavaScript. Serve the repository root with a static host that resolves directory `index.html` files. `/delete-account`, `/privacy-policy` and `/support` resolve to their directories (hosts may redirect to a trailing slash).

## Public deployment configuration

Node.js 22 or newer runs the configuration script without dependencies. Set the deployment base URL and real support email before production:

```powershell
# Supply PUBLIC_SITE_URL and SUPPORT_EMAIL through deployment configuration.
node scripts/configure-site.mjs --production
```

The command refuses production without both values or with invalid configuration. It generates ignored `public-config.js`; deploy that file alongside the static pages. These settings are public, not secrets. No official domain or support email is hardcoded.

For an unconfigured development preview, run `node scripts/configure-site.mjs` without production. Email links remain hidden until a valid support email exists. Internal links also work when deployed below a project base path.

The public pages describe P09/P10 retention and account-deletion requests. They do not collect JWTs, Google ID tokens, passwords or evidence snapshots, and introduce no ticket system or Support API. Support verifies ownership and handles active requests using the existing P07 CLI; account deletion must preserve the backend's Google reauthentication requirement.

Check routes/assets and deployment settings with `node scripts/check-site.mjs` and `node scripts/check-config.mjs`. The latter uses `.invalid` fixture addresses and restores the existing public configuration afterward, initializing an unconfigured development preview only if no configuration file existed.

Publish only after configuring the actual support channel and hosting the three routes. The backend repository documents the maintenance schedule and internal service-role permissions.

## GitHub Pages setup

The `.github/workflows/deploy-pages.yml` workflow publishes on pushes to `main` and can also run manually. It uses Node.js 22 to generate production configuration, validates the site, and uploads only the public HTML/CSS/JavaScript and assets. Generated `public-config.js` is included in the deployment without being committed.

1. Open repository **Settings > Secrets and variables > Actions > Variables** and create two repository variables:

   | Name | Value |
   | --- | --- |
   | `PUBLIC_SITE_URL` | `https://flashhelper.github.io/FlashHelper-LandingPage/` for the default project URL; use the actual HTTPS base URL if a custom domain is configured. |
   | `SUPPORT_EMAIL` | The real, monitored support email address. |

2. Open **Settings > Pages > Build and deployment** and select **GitHub Actions** as the source. The workflow is already included; no extra template is needed.
3. Open **Actions > Deploy GitHub Pages > Run workflow**, select `main`, and run it. Future pushes to `main` deploy automatically. After changing repository variables, run the workflow again to publish the new values.
4. Wait for a successful deployment, then open the homepage and `/delete-account/`, `/privacy-policy/`, and `/support/` below the configured base URL. Refresh each route and check the support email links.

Deployment fails before publication when either variable is missing or invalid. If the initial push starts a run before setup is complete, configure the variables and Pages source, then run the workflow again.
