# ParkEase deployment

[Customer website](https://parkease-india-v2.vercel.app/) · [Operator portal](https://parkease-india-v2.vercel.app/admin.html) · [Final source](../source-code/)

The repository application directory is now **source-code/**. The existing live Vercel project name and URL remain `parkease-india-v2`; the separate database remains `parkease_india_v2`. Renaming the repository folder does not require renaming either resource.

## Deployment diagram

[Editable draw.io file](ParkEase_Deployment_Diagram.drawio) · [PDF](ParkEase_Deployment_Diagram.pdf)

![Production deployment diagram](ParkEase_Deployment_Diagram.png)

The diagram contains editable native shapes/connectors. Its PDF uses the same nodes, labels and layout. It shows the manual CLI deployment path; automatic GitHub deployment is not claimed.

## Runtime and hosting

- Customer and operator browsers receive static HTML, compiled CSS, JavaScript and images from Vercel over HTTPS.
- Browser requests to `/api/*` use the Express application exported from `api/index.js` as a Node.js 22 function.
- JWT/bcrypt account authentication and ownership checks protect customer and operator actions.
- Mongoose connects over TLS to the separate `parkease_india_v2` database on MongoDB Atlas.
- Private MONGO_URI, JWT_SECRET and DEMO_API_KEY values stay in Vercel. No credential values appear in the diagram, screenshots or archive.
- Listings refresh every 30 seconds. No WebSocket, payment gateway, real camera or barrier is connected.
- The earlier parkease-blue deployment and parkease database are preserved.

## Build and deploy

For a GitHub import, use `source-code` as **Root Directory**, Framework Other and Node.js 22.x. The configuration installs root build dependencies plus server dependencies, runs `npm run build`, and serves `client/dist` with the API rewrite.

For a manual deployment, work inside `source-code`, link only to the existing `parkease-india-v2` project, and use its guarded `Deploy-Vercel.cmd`. The current live deployment uses this manual workflow; changing a GitHub folder alone does not deploy it.

## Latest deployment screenshots

Captured from the live deployment on **30 November 2026**. Operator/session images use a clearly labelled temporary demo location and accounts. Those fixtures were removed after capture. These are actual browser captures, not generated mockups.

### Customer website

![Customer desktop](../source-code/client/assets/deployment/landing-desktop.png)

### Operator dashboard

![Operator desktop - demo data](../source-code/client/assets/deployment/operator-desktop.png)

### Active customer parking

![Driver session - demo data](../source-code/client/assets/deployment/driver-desktop.png)

### Mobile views

| Customer landing | Parking search | Operator locations |
| --- | --- | --- |
| ![Landing mobile](../source-code/client/assets/deployment/landing-mobile.png) | ![Driver mobile](../source-code/client/assets/deployment/driver-mobile.png) | ![Operator mobile](../source-code/client/assets/deployment/operator-mobile.png) |

## Preserved project materials

Existing `Docs/`, `Proposal/`, `Prototype/`, `journal/`, root `client/` and root `server/` remain unchanged. The previously deleted application docs directory was not restored. New deployment documentation is isolated here.
