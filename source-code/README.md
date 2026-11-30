# ParkEase - Source Code

Live customer website: https://parkease-india-v2.vercel.app/

Live operator dashboard: https://parkease-india-v2.vercel.app/admin.html

The refined interface puts parking discovery first, with clearer booking steps, mobile navigation, price sorting, map links, reservation estimates, retry states and operator location search. See the [deployment guide](../deployment/README.md) for the configured hosting details.

![Latest customer deployment](client/assets/deployment/landing-desktop.png)

![Latest operator deployment](client/assets/deployment/operator-desktop.png)

[All current desktop/mobile screenshots](../deployment/README.md#latest-deployment-screenshots) · [Editable deployment diagram](../deployment/ParkEase_Deployment_Diagram.drawio) · [Diagram PDF](../deployment/ParkEase_Deployment_Diagram.pdf)

This is a complete new version. It uses the supplied `parkeaselanding.html` as the main frontend and adapts `indexparkease.html` into a project information page. The previous working application, its files and https://parkease-blue.vercel.app remain unchanged.

## What is included

- Driver website at `/`: account registration, vehicle profiles, Indian city discovery, EV filtering, capacity reservations, floor occupancy, simulated entry, billing, demo wallet, timed exit and booking history.
- Operator portal at `/admin.html`: operator registration/login; create, edit, pause, remove and restore owned parking locations; configure rate, floors, total spaces and EV spaces.
- Project information page at `/project.html`, using the supplied lighter page's styling with implementation details corrected for this version.
- Separate Express/Mongoose backend, Vercel configuration and API checks.
- Unmodified copies of both supplied HTML files under `references/`.

Supported cities: Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune and Ahmedabad. Prices use INR. The map coordinates supplied for city selection are approximate city centres; operators must enter the actual parking location's coordinates.

Wallet top-ups and card payments are simulations. No real money is charged. ANPR entry and barrier operations are simulated buttons. This version does not connect physical cameras, chargers, gates or real FASTag accounts.

## Separation from the working version

The new Vercel project is `parkease-india-v2`. Never link this directory to the existing `parkease` project. Check the linked project name before each deployment.

The backend uses the separate MongoDB database `parkease_india_v2` by default, even when the URI names another database. `MONGO_DB_NAME=parkease` is explicitly rejected to protect the previous data. You may use the same Atlas cluster with a database user authorized for the new database. Existing accounts and parking records are not migrated or altered.

The original source files were checked against hashes captured before this work. The two supplied desktop HTML files were also left unchanged. The original root project folders are preserved. See the [deployment guide](../deployment/README.md).

## Local setup

Use Node.js 22 and a MongoDB replica set or Atlas. From this directory:

```powershell
npm ci --include=dev
npm ci --prefix server
Copy-Item server/.env.example server/.env
```

Edit `server/.env` privately. Configure:

```text
MONGO_URI=your-private-Atlas-connection-string
MONGO_DB_NAME=parkease_india_v2
JWT_SECRET=a-new-random-value-of-at-least-32-characters
DEMO_API_KEY=a-different-new-random-value
NODE_ENV=development
PORT=5000
```

Generate random values locally without sharing them in chat or source control. Do not reuse credentials that were exposed in the original repository or chat.

```powershell
npm run build
npm start
```

Open `http://localhost:5000/` and `http://localhost:5000/admin.html`. Opening the HTML by double-clicking does not start the backend. Tailwind is compiled locally during build; the production website does not depend on its development CDN.

## First demonstration

1. Open `/admin.html` and create a parking operator account. Operator self-registration is for the academic demo; it does not verify legal business ownership.
2. Add a parking location with city, street address, actual map coordinates, INR hourly rate, floors and EV capacity.
3. Open the driver page in a separate browser tab and create a driver account and vehicle.
4. Select the city, reserve the location and simulate arrival.
5. Request exit. Top up demo wallet credits or choose simulated card payment.
6. Confirm demo settlement and simulate exit within the displayed 15-minute authorization.
7. Check booking history, then return to the operator portal to edit or remove the location.

Operator data is scoped to the signed-in operator. A driver cannot administer locations. Operators cannot edit or remove another operator's locations. Removal archives the listing while preserving history and allows restoration. Capacity changes and removal are blocked when current bookings or parked vehicles remain. Rate changes apply to future bookings; existing bookings retain their rate snapshot.

## New Vercel deployment

The separate project is already configured and live. Use `Deploy-Vercel.cmd` from the existing linked folder for later updates; its guard rejects a different project. When using an extracted copy, link it to the new project first. No deployment credentials are bundled.

The commands below document a fresh setup; do not recreate a project that already exists.

```powershell
npx.cmd vercel login
npx.cmd vercel project create parkease-india-v2 --scope yuvrajbhardwajs-projects
npx.cmd vercel link --yes --project parkease-india-v2 --scope yuvrajbhardwajs-projects
```

Set `MONGO_URI`, `MONGO_DB_NAME`, `JWT_SECRET`, `DEMO_API_KEY` and `NODE_ENV=production` on the NEW project. Use fresh secrets and ensure the Atlas user can read/write `parkease_india_v2`. Root Directory should be empty when deploying this standalone folder. Choose Framework Other and Node.js 22.x. `vercel.json` supplies install/build/output commands.

```powershell
npx.cmd vercel --prod
```

When importing this repository version through GitHub, use `source-code` as Root Directory for the NEW Vercel project. Do not change the original project's settings, domains or production branch.

## API overview

Public:
- `GET /api/regions`: supported city metadata.
- `POST /api/auth/register`: driver registration.
- `POST /api/auth/operator-register`: academic-demo operator registration.
- `POST /api/auth/login`: returns JWT and account identity.
- `GET /api/facilities`: optional city, EV and location filters.
- `GET /api/facilities/:id/slots`: current floor occupancy without driver details.

Signed-in driver/account routes:
- `POST /api/vehicles`
- `GET /api/account/overview`
- `POST /api/account/wallet/topup`: listed demo-credit amounts only.
- `POST /api/reservations`, `POST /api/reservations/:id/cancel`
- `POST /api/payments`: zero-value simulated reservation confirmation.
- `POST /api/sessions/entry`
- `POST /api/sessions/:id/exit-request`
- `POST /api/sessions/:id/confirm-payment`: simulated card or demo wallet.
- `POST /api/sessions/:id/release`: requires paid demo bill and valid exit authorization.

Operator-only, owner-scoped routes:
- `GET/POST /api/admin/facilities`
- `PATCH/DELETE /api/admin/facilities/:id`
- `PUT /api/admin/facilities/:id/capacity`
- `POST /api/admin/facilities/:id/restore`
- `GET /api/admin/occupancy`, `GET /api/admin/revenue`

Protected routes use `Authorization: Bearer <JWT>`. The diagnostic key applies to `/api/health/ready` only and is never embedded in browser assets. `/api/health/live` is public. Operator summaries aggregate completed demo bills rather than real settlement revenue.

## Verification

Local validation completed: production asset build, 69 API checks including local expiry fixtures, real Chrome operator/driver workflow, desktop/mobile visual review, cross-account denial, concurrent-entry protection, archive/restore and original-database sentinel preservation. The ordinary remote API script runs 67 checks because it skips direct local expiry fixtures.

```powershell
$env:BASE_URL='https://your-new-india-project.vercel.app'
node scripts/test-api.mjs
```

The script creates synthetic demo users and parking locations. Use a demonstration database. The independent V2 production deployment is live. Its API and customer/operator browser workflows were verified against the separate V2 database. Local test credentials are generated only for isolated test runs and are not deployed accounts.

Future work: verified operator onboarding, abuse controls, reservation expiry, production payment reconciliation, hardware integration, real notifications, comprehensive load/failure testing and full accessibility audit.

## Repository publication

The final source belongs under `source-code/`. The repository keeps the previous root client/server code and original project materials intact. Import `source-code` as the Root Directory when configuring a new GitHub-backed Vercel project. The existing deployment is updated separately by CLI.

References: [Vercel project commands](https://vercel.com/docs/cli/project), [Vercel linking](https://vercel.com/docs/cli/link), [MongoDB transactions](https://www.mongodb.com/docs/manual/core/transactions/).
