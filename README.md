# ParkEase

The original implementation and prototype remain in their existing folders. The new India version is isolated under [`india-v2/`](india-v2/README.md).

## India V2

[Live customer website](https://parkease-india-v2.vercel.app/) · [Live operator dashboard](https://parkease-india-v2.vercel.app/admin.html)

Refined customer navigation, search sorting, map links, reservation cost estimates and searchable operator listings are included.

Uses the supplied dark landing page for the customer website and the lighter design for project information. Includes a separate parking operator portal for Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune and Ahmedabad.

- Customer registration, vehicle profiles, city search, reservations, floor occupancy and booking history.
- Operator registration, owned location creation/editing, INR rates, floor/EV capacity, archive and restoration.
- Express/MongoDB backend with account and operator ownership checks.
- Demo wallet, payment, camera entry and barrier exit simulations.
- Separate database and new Vercel project; no migration or change to the previous deployment.

[Setup and API documentation](india-v2/README.md) · [Validation](india-v2/docs/VALIDATION.md) · [Preservation](india-v2/docs/PRESERVATION.md)

![India customer website](india-v2/docs/screenshots/landing-desktop.png)

![Parking operator portal](india-v2/docs/screenshots/operator-desktop.png)

69 isolated local API checks, 67 production API checks and local/production browser workflows passed. The separate V2 cloud deployment is live. No real payments or physical hardware are connected.

`index.html` is the updated static project information page. To run the application, deploy the complete `india-v2` project following its README; GitHub Pages alone cannot run the backend.
