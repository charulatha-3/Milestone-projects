# Petal & Pocket 🌷

A responsive React e-commerce storefront built with Vite and the Fake Store API.

## Features
- Product catalogue loaded from `https://fakestoreapi.com/products`
- Categories loaded from the API
- Live title search, category filtering, and price sorting
- Individual product detail routes
- Add to bag from listing and detail pages
- Cart quantity controls, remove action, subtotal and total
- Shared cart state with React Context
- Cart persistence with localStorage
- Loading, error, empty-cart, empty-search and 404 states
- Responsive layout for desktop, tablet and mobile

## Tech stack
React, Vite, JavaScript, React Router, Context API, CSS and Fetch API.

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

## Price display note
Fake Store API provides prices in USD. For this student demo, the storefront displays an illustrative INR conversion using a fixed multiplier of 90. It is not a live exchange rate. Update `DEMO_USD_TO_INR` in `src/components/ProductCard.jsx` if needed.

## Deployment
Deploy this Vite project to Vercel or Netlify. The included `vercel.json` rewrites client-side routes to the app entry point. Add your final deployment URL here.

## Screenshots
Add screenshots of the desktop and mobile layouts here before submission.

## AI usage note
AI assistance was used to help plan the component structure, generate starter code, and explain implementation steps. The project was reviewed and adapted as a learning exercise. The student should understand, test, and be able to explain the code before submission.

## Notes
The product catalogue is fetched from the Fake Store API; products are not hard-coded in the application. Checkout is a demonstration only and does not process payments.
