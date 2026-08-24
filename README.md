# Ledgerly

Ledgerly is a responsive personal expense tracker MVP for recording expenses, reviewing income and spending, and keeping monthly budgets visible.

The current version is a lightweight browser application built with HTML, CSS, and vanilla JavaScript. It runs without a backend and stores newly added transactions in the browser's `localStorage`.

## Features

- Dashboard with balance, income, expense, and budget summaries
- Recent transaction list
- Add expense form with amount, date, category, and optional note
- Automatic balance, income, and expense calculations
- Transactions view with search and category/type filters
- Budget overview with spending progress
- Reports view with spending categories and an insight panel
- Category management view
- Settings view for currency, appearance, and summary preferences
- Responsive mobile navigation
- Local browser persistence using `localStorage`
- Accessible labels for navigation, form fields, controls, and chart content

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`
- Google Fonts: DM Sans and Fraunces

## Project Structure

```text
firstAIproject/
├── index.html    # Application markup and page views
├── styles.css    # Visual design and responsive layout
├── app.js        # Navigation, transaction logic, filtering, and persistence
├── plan.md       # Product and implementation planning prompt
└── README.md     # Project documentation
```

## Run Locally

No package installation or build step is required.

### Option 1: Open directly

Open `index.html` in a modern web browser.

### Option 2: Use a local server

From the project directory, run one of these commands:

```powershell
python -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

Alternatively, use the VS Code Live Server extension.

## How to Use

1. Open the application.
2. Select **Add expense**.
3. Enter a description, amount, date, and category.
4. Select **Save expense**.
5. Review the updated totals on the dashboard.
6. Open **Transactions** to search or filter entries.
7. Use **Budgets** and **Reports** to review spending patterns.

Transactions added in the browser remain available after refresh because they are stored in `localStorage` for that browser profile.

## Data Behavior

The app starts with sample transactions. New expenses are added to the local transaction list and saved under the browser storage key:

```text
ledgerly-transactions
```

Clearing browser site data removes locally saved transactions and restores the initial sample data.

## Current Limitations

This is an MVP frontend prototype. The following are not implemented yet:

- User registration, login, and password reset
- Shared family accounts and user permissions
- Backend API and PostgreSQL database
- Cloud synchronization across devices
- Editing and deleting transactions
- Income entry form
- Editable budgets and categories
- Receipt uploads
- CSV or PDF export
- Recurring transactions
- Bank integrations and automatic imports
- Notifications and email delivery

## Roadmap

1. Add a backend API and PostgreSQL data model.
2. Add authentication and user-specific data access.
3. Add transaction editing, deletion, and income entry.
4. Make budgets, categories, and reports data-driven.
5. Add receipt storage and CSV export.
6. Add recurring transactions and scheduled reminders.
7. Add automated tests and production deployment.

## Development Notes

The app is intentionally dependency-free so the current MVP can be opened immediately. Keep the main interaction behavior in `app.js` and the responsive presentation in `styles.css`. When adding a backend, replace the `localStorage` persistence layer with authenticated API requests while preserving the existing user flows.

## License

No license has been selected for this project yet.
