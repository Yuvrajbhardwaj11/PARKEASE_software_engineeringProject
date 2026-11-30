# ParkEase India

Parking discovery, reservations and operator management for Indian metro cities.

**[Live customer website](https://parkease-india-v2.vercel.app/)** · **[Operator dashboard](https://parkease-india-v2.vercel.app/admin.html)**

## Final source code

The final deployed application is in **[`source-code/`](source-code/)**. It contains the complete customer frontend, operator dashboard, Express backend, MongoDB models, build configuration and Vercel deployment files.

Download the entire final project as one file: **[ParkEase_Final_Source.zip](ParkEase_Final_Source.zip)**. This refreshed archive contains the renamed source-code folder, current screenshots and the draw.io/PDF deployment diagram. It includes compiled frontend assets; generated assets are excluded from the source folder in Git and rebuilt with `npm run build`.

Archive SHA-256: `7a8e58c3af9e804d78d943db0e58fc8589a96fd7e685b8886a7d4900d2c94754`

| Path | Contents |
| --- | --- |
| `source-code/client/` | Final customer website, operator portal, project information page, styles and browser logic |
| `source-code/server/` | Express API, authentication, database models, reservations, sessions and operator controls |
| `source-code/api/` | Vercel function entry point |
| `source-code/scripts/` | Build, deployment guard, local launcher and API verification |
| `deployment/` | Deployment guide, editable draw.io diagram and PDF |
| `source-code/references/` | Original supplied HTML references |
| `ParkEase_Final_Source.zip` | Complete final source and compiled frontend in one downloadable file |

The existing **Docs, Proposal, Prototype and journal folders are preserved unchanged** from the current repository. Existing root `client/` and `server/` folders are also retained. Use `source-code/` for the final deployed version.

## Deployment diagram

[Editable draw.io diagram](deployment/ParkEase_Deployment_Diagram.drawio) · [PDF](deployment/ParkEase_Deployment_Diagram.pdf)

![Production deployment](deployment/ParkEase_Deployment_Diagram.png)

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
Set-Location source-code
npm ci --include=dev
npm ci --prefix server
Copy-Item server/.env.example server/.env
```

Configure `server/.env` privately using the values described in [the setup guide](source-code/README.md). Then:

```powershell
npm run build
npm start
```

Open `http://localhost:5000/` and `http://localhost:5000/admin.html`. First create an operator account and add a location, then register a separate customer account to book it.

## Deployment

The live version uses the separate Vercel project `parkease-india-v2` and database `parkease_india_v2`. For a GitHub import of this repository, set **Root Directory to `source-code`**, Framework Other and Node.js 22.x. Installation/build/output settings are provided in `source-code/vercel.json`.

Private production environment variables belong in Vercel, not GitHub. They are not included in this repository or the ZIP. Do not link this version to the previous `parkease` deployment.

[Deployment details](deployment/README.md) · [API and setup guide](source-code/README.md) · [Deployment diagram PDF](deployment/ParkEase_Deployment_Diagram.pdf)

## Verification

At the final deployment, 69 isolated local API checks, 67 production API checks and customer/operator browser workflows passed. Mobile and desktop layouts, retry recovery and keyboard controls were checked. Synthetic production test records were removed after testing.

Screenshots below were captured from the live deployment on **30 November 2026**. Authenticated screens use temporary demo accounts and a clearly labelled demo parking location.

![Latest customer website](source-code/client/assets/deployment/landing-desktop.png)

![Latest operator dashboard - demo data](source-code/client/assets/deployment/operator-desktop.png)

![Latest customer parking session - demo data](source-code/client/assets/deployment/driver-desktop.png)

| Mobile landing | Mobile parking search | Mobile operator portal |
| --- | --- | --- |
| ![Landing](source-code/client/assets/deployment/landing-mobile.png) | ![Search](source-code/client/assets/deployment/driver-mobile.png) | ![Operator](source-code/client/assets/deployment/operator-mobile.png) |

[All deployment screenshots and hosting details](deployment/README.md)
