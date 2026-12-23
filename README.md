# Be Bodywise UsageWise — Fellowship MVP

A polished, mobile-first React + Vite consumer-facing concept app.

## Concept
UsageWise helps customers estimate how long a personal-care product pack may last based on their own usage inputs and compare available pack sizes. It is a simple quantity-duration planning tool, not a product-use recommendation.

## User journey
1. Select a product or choose a custom product.
2. Select/enter pack quantity.
3. Enter estimated amount per use, uses per day, and days used per week.
4. Calculate a personal duration estimate.
5. Review weekly consumption, total estimated uses, and pack-size duration comparison.
6. Reset or view the calculation explanation.

## Essential MVP features
- Product selection and illustrative pack-size options
- Custom pack-size input
- Usage frequency and amount inputs
- Duration calculation
- Pack size comparison
- Responsive UI, reset, validation, and calculation explanation

## Run locally
Install Node.js 18+ then:

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually http://localhost:5173).

## Build and preview
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Create a GitHub repository and upload this folder's files.
2. Go to https://vercel.com and import the repository.
3. Vercel detects Vite automatically.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy and share the resulting URL.

Alternatively, install Vercel CLI and run `npx vercel` from the project directory.

## Important data note
Pack sizes included are illustrative examples and should be verified against current official Be Bodywise product listings before public launch. No personal interview information is included. Usage inputs are user-entered estimates; the app does not advise how much to apply, diagnose conditions, or claim product outcomes.

## Research caveat
The problem framing—difficulty estimating product duration and selecting a suitable pack based on personal usage—should be confirmed using genuine customer interviews before representing it as a validated finding.
