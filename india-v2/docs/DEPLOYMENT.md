# Live deployment

Customer: https://parkease-india-v2.vercel.app/

Operator dashboard: https://parkease-india-v2.vercel.app/admin.html

Project information: https://parkease-india-v2.vercel.app/project.html

Vercel project: yuvrajbhardwajs-projects/parkease-india-v2

Database: parkease_india_v2 on the existing Atlas cluster. The previous parkease database and deployment are preserved. No previous accounts or locations were migrated.

## Hosting configuration

- Node.js 22.x; Framework Other; standalone project root has no additional Root Directory.
- Static frontend: client/dist, compiled by npm run build.
- Backend: api/index.js delegates to the Express application. /api routes use the Vercel Node function.
- Install command installs root build dependencies and server runtime dependencies.
- Production MONGO_URI, JWT_SECRET and DEMO_API_KEY are private Vercel secrets. The signing and diagnostic keys are new. MONGO_DB_NAME and NODE_ENV are configured separately.
- Basic response headers disable framing and MIME sniffing; API responses are marked no-store.
- Local database tools and private environment files are excluded from deployment and the downloadable source archive.

## First use

1. Open the operator dashboard and create an operator account.
2. Add a location, exact coordinates, city, rate, floor count and EV capacity.
3. Open the customer website, register a separate customer account and add a vehicle.
4. Search for that location and follow the reservation, simulated arrival, payment and exit steps.

Synthetic test records were removed after verification. Real operator listings appear only after an operator adds them. Public operator signup is a demonstration workflow and does not verify business ownership. Payments, camera scans and barriers are simulations.

## Future updates

Keep the existing V2 project link and run Deploy-Vercel.cmd. It verifies the project name before publishing. If extracting the archive elsewhere, first run:

```powershell
npx.cmd vercel login
npx.cmd vercel link --yes --project parkease-india-v2 --scope yuvrajbhardwajs-projects
```

The live secrets stay in Vercel; do not add them to the frontend, repository or chat. Never link this source to the original parkease project.

Official reference: https://vercel.com/docs/frameworks/backend/express
