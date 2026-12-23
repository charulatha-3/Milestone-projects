# PocketPlan — Income & Expense Tracker

A responsive, browser-based personal finance tracker built with **HTML5, CSS3 and vanilla JavaScript (ES6+)**. No framework, backend, database or build step is required.

## Features

- Add income and expense entries with description, amount, category and date.
- Live total income, total expenses and balance calculations in Indian Rupees (INR).
- Delete and edit transactions.
- Search by description/category and filter by transaction type.
- Persist transactions and theme preference with `localStorage`.
- Dark/light theme toggle.
- Category-wise expense breakdown using CSS bars.
- Export transaction history as CSV.
- Responsive layout for mobile, tablet and desktop.
- Form validation for required fields, positive amounts and future dates.

## Run locally

1. Download and extract the project ZIP.
2. Open the `income-expense-tracker` folder.
3. Double-click `index.html` to open it in your browser.

For a local development server, open a terminal in this folder and run:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

You can also use the VS Code Live Server extension, but it is optional.

## Deploy free with GitHub Pages

1. Create a new GitHub repository, for example `pocketplan-tracker`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md` and `.gitignore` to the repository root.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait for GitHub Pages to publish the site. Your live URL will appear in the Pages section.

### Deploy with Netlify

1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually**.
3. Drag the extracted project folder (containing `index.html` at its root) into the deploy area.
4. Netlify will publish the site and provide a URL.

### Deploy with Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Keep the framework preset as **Other**.
4. Leave the build command and output directory blank; the site is static.
5. Deploy.

**Important:** Set the project root to the folder containing `index.html`, not to the HTML file itself.

## Project structure

```text
income-expense-tracker/
├── index.html
├── style.css
├── script.js
├── README.md
└── .gitignore
```

## Data and privacy

Transactions are stored in the browser's `localStorage` on the device/browser where they were entered. They are not uploaded to a server and will not automatically sync between devices. Clearing browser site data may remove saved transactions. Export a CSV backup periodically.

## Git workflow example

```bash
git init
git add .
git commit -m "Create responsive PocketPlan tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/pocketplan-tracker.git
git push -u origin main
```

Use meaningful commits as you build, for example:
- `Add semantic transaction form`
- `Create responsive dashboard styles`
- `Implement transaction calculations and storage`
- `Add filters, editing and CSV export`

## AI assistance note

AI assistance was used to help scaffold the project, suggest the layout, and explain/debug implementation details. Review the code, test the features, and make sure you can explain the HTML structure, CSS layout, DOM events, validation, array methods and localStorage logic before submitting. Update this note to accurately describe any additional AI assistance you use.

## Viva preparation

Be ready to explain:
- Why `defer` is used on the JavaScript file.
- How `addEventListener()` handles form submission and button clicks.
- How `reduce()` calculates income and expense totals.
- How `filter()` supports search and type filtering.
- Why `textContent` is used when displaying user-entered descriptions.
- How `localStorage` saves and restores transaction data.
- How media queries change the layout at smaller screen widths.
