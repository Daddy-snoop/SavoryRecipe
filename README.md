# Savory — Recipe App (GUVI Mini Project 2)

A complete React JS + Tailwind CSS application using fetch and the live public TheMealDB v1 API. The project is frontend-only, as the brief does not require a backend or database. Favorites are saved in each browser using localStorage. Recipe data and imagery belong to TheMealDB; the app credits the source.

## Prerequisites
Install Node.js 22 LTS from https://nodejs.org/ (Node 20+ is supported), VS Code from https://code.visualstudio.com/ and Git from https://git-scm.com/.
Optional VS Code extensions: Tailwind CSS IntelliSense (Tailwind Labs), Prettier (Prettier). No extension is required.

1. Extract this ZIP, select **File → Open Folder** in VS Code, and open the extracted **savory** folder containing package.json.
2. Open **Terminal → New Terminal**, then run:

```bash
node -v
npm -v
npm ci
npm run dev
```

3. Open the local URL printed by Vite (usually http://localhost:5173). Internet access is required for recipe data and images. Stop with Ctrl+C.
If PowerShell blocks npm.ps1, use npm.cmd ci and npm.cmd run dev, or select Command Prompt as the terminal profile. Do not change your system execution policy just for this project.

## Folder structure

```
savory/
├── public/favicon.svg
├── src/
│   ├── components/
│   │   ├── Icon.jsx         # reusable SVG icons
│   │   ├── MealCard.jsx     # thumbnails, titles, category and favorite buttons
│   │   └── RecipeDialog.jsx # details, ingredients, instructions, video link
│   ├── lib/
│   │   ├── api.js           # fetch, caching, API lookups and filter intersection
│   │   └── recipes.js       # normalization, ingredients and favorite helpers
│   ├── App.jsx              # hooks, UI and screen state
│   ├── index.css            # Tailwind directives and responsive styling
│   └── main.jsx             # React entry point
├── tests/recipes.test.js
├── .env.example
├── .gitignore
├── index.html
├── netlify.toml
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## What to demonstrate
- Initial discovery shows live recipes beginning with C, not a full copy of the API database.
- Search for pasta or curry. Search is by partial meal name. The app waits 350 ms before making a new search request.
- Select a category (e.g. Chicken) and a main ingredient (e.g. Chicken Breast). The free API only supports one ingredient per request, so search, category and ingredient results are independently fetched then intersected by meal ID. All filters operate together.
- Recipe cards show name, thumbnail, category and a favorite button. Ingredient-only searches use detail lookups for visible cards if category is not returned. More results can be loaded twelve at a time. Missing data and failed requests are handled without inventing or substituting recipes.
- Click a card. Complete details open in a dialog: category, area, ingredients paired with original quantities, instructions, and a video link when supplied. Click Back to recipes, Close, or press Esc.
- Save a meal, click Favorites, refresh the browser, then remove it. Favorites are private to the browser/device and persist via localStorage.
- Try a nonsense search, clear filters and retry after disconnecting your internet. No mock data appears in production.
- Resize the browser between desktop, tablet and mobile sizes.

## Automated verification

```bash
npm test
npm run build
npm run preview
```

The tests cover filter intersections, no matches, ingredient pairing, safe links, favorites, API query formatting/caching and HTTP/empty-response handling. Network-dependent unit tests use controlled stub responses, so they do not require internet. The live browser app always queries the real API. Preview serves the actual optimized output.

## GitHub

Create an empty repository on GitHub (do not initialize with a README; this project already has one). In the VS Code terminal from savory:

```bash
git init
git add .
git commit -m "Build Savory recipe discovery app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace YOUR_USERNAME and YOUR_REPO with your actual repo URL. Authenticate via GitHub as prompted. Do not commit node_modules, dist or secret .env files.

## Netlify deployment (educational demonstration)

1. Sign in to Netlify, choose Add new project / Import an existing project, then select GitHub.
2. Authorize repository access and choose your savory repository.
3. Build command: npm run build; publish directory: dist. The included netlify.toml configures these and Node 22. Base directory is the repository root (where package.json resides).
4. Deploy. Open the generated site and test live API browsing, filters, detail and favorites. No server or MongoDB is needed.
5. Submit the GitHub and Netlify links only after you have verified both.

Official Vite deployment guidance: https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/

## API and implementation notes

Official documentation: https://www.themealdb.com/api.php
The public development key 1 is intended for development/educational use. The project uses it by default, so no credentials or registration are needed for coursework. Review TheMealDB's terms and obtain the appropriate access if using this app for general public production or a commercial product: https://www.themealdb.com/terms_of_use.php. Vite environment variables are browser-visible; never put a private key or secret into this frontend.

Endpoints (base https://www.themealdb.com/api/json/v1/1/):
- search.php?f=c — initial discovery
- search.php?s=... — meal name search
- filter.php?c=... — category filter
- filter.php?i=... — main ingredient filter
- list.php?c=list — category options
- list.php?i=list — ingredient options
- lookup.php?i=... — full meal by ID

Functions use URLSearchParams and five-minute response caching, deduplicate simultaneous requests, avoid displaying stale responses after fast changes, and hydrate visible summary results in groups of four. Ingredient and measurement fields are paired by numbered index. When a link or field is missing, its button is omitted or a clear empty state is shown. The React state controls search, filters, pagination, dialog and favorites; effects perform asynchronous API requests and localStorage writes. Tailwind and custom CSS implement responsive layouts and focus indicators.

This application does not contain an Express server, MongoDB, user authentication or external API keys, because they are unnecessary for Mini Project 2's requirements. The user can extend those later if the final project requires MERN.
