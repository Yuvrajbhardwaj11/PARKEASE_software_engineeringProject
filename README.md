# ParkEase India

Parking discovery, reservations and operator management for Indian metro cities.

**[Live customer website](https://parkease-india-v2.vercel.app/)** · **[Operator dashboard](https://parkease-india-v2.vercel.app/admin.html)**

## Final source code

The final deployed application is in **[`india-v2/`](india-v2/)**. It contains the complete customer frontend, operator dashboard, Express backend, MongoDB models, build configuration and Vercel deployment files.

Download the entire final project as one file: **[ParkEase_Final_Source.zip](ParkEase_Final_Source.zip)**. This archive is byte-for-byte identical to the final deployment package previously supplied. It includes compiled frontend assets; generated assets are excluded from the source folder in Git and rebuilt with `npm run build`.

Archive SHA-256: `26339cce347b79dd8d0c450196062280c78e2e6fc37a7fab51a6cbf6ce529e87`

| Path | Contents |
| --- | --- |
| `india-v2/client/` | Final customer website, operator portal, project information page, styles and browser logic |
| `india-v2/server/` | Express API, authentication, database models, reservations, sessions and operator controls |
| `india-v2/api/` | Vercel function entry point |
| `india-v2/scripts/` | Build, deployment guard, local launcher and API verification |
| `india-v2/docs/` | V2 setup, deployment and validation information |
| `india-v2/references/` | Original supplied HTML references |
| `ParkEase_Final_Source.zip` | Complete final source and compiled frontend in one downloadable file |

The existing **Docs, Proposal, Prototype and journal folders are preserved unchanged** from the current repository. Existing root `client/` and `server/` folders are also retained. Use `india-v2/` for the final deployed version.

## What it does

- Customer registration, vehicle profiles, city and area search, EV filters, price sorting and map links.
- Capacity reservations, arrival simulation, floor allocation, parking duration, estimated bills and booking history.
- Operator-owned location creation/editing, hourly rates, floor and EV capacity, removal and restoration.
- Demo wallet/card settlement and a server-checked exit authorization window.
- Responsive customer and operator interfaces, reservation estimates and connection-retry screens.

Supported cities: Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune and Ahmedabad. Prices are in INR.

Payments, camera scans and barriers are simulations. Operator signup does not verify legal business ownership.

## Run locally

Use Node.js 22 and MongoDB Atlas or a replica set. From the repository root:

```powershell
Set-Location india-v2
npm ci --include=dev
npm ci --prefix server
Copy-Item server/.env.example server/.env
```

Configure `server/.env` privately using the values described in [the setup guide](india-v2/README.md). Then:

```powershell
npm run build
npm start
```

Open `http://localhost:5000/` and `http://localhost:5000/admin.html`. First create an operator account and add a location, then register a separate customer account to book it.

## Deployment

The live version uses the separate Vercel project `parkease-india-v2` and database `parkease_india_v2`. For a GitHub import of this repository, set **Root Directory to `india-v2`**, Framework Other and Node.js 22.x. Installation/build/output settings are provided in `india-v2/vercel.json`.

Private production environment variables belong in Vercel, not GitHub. They are not included in this repository or the ZIP. Do not link this version to the previous `parkease` deployment.

[Deployment details](india-v2/docs/DEPLOYMENT.md) · [API and setup guide](india-v2/README.md) · [Validation](india-v2/docs/VALIDATION.md)

## Verification

At the final deployment, 69 isolated local API checks, 67 production API checks and customer/operator browser workflows passed. Mobile and desktop layouts, retry recovery and keyboard controls were checked. Synthetic production test records were removed after testing.

![Final customer website](india-v2/docs/screenshots/landing-desktop.png)

![Final operator dashboard](india-v2/docs/screenshots/operator-desktop.png)
