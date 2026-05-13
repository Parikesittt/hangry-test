# Hangry Expense Tracker

A modern, keyboard-friendly expense tracker built with React, TypeScript, and Tailwind CSS.

## Features

- **Fast Transaction Entry**: Tab-based navigation with smart keyboard shortcuts
- **Dual Mode**: Track both expenses and income with separate categorization
- **Smart Date Handling**: Quickly set today (T) or yesterday (Y) dates
- **Flexible Filtering**: View transactions by date, category, or account
- **Real-time Summary**: Instant calculations of totals and net balance
- **Data Persistence**: Uses localStorage to retain transactions (check data.ts for initial data)
- **Responsive Design**: Works on desktop and mobile devices
- **Accessible**: Keyboard navigable with clear visual feedback

## Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS for utility-first styling
- **Date Handling**: date-fns for date manipulation and formatting
- **Build Tool**: Create React App (react-scripts)
- **Type Safety**: Strict TypeScript configuration

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/hangry-expense-tracker.git
   ```

2. Navigate to the project directory:
   ```bash
   cd hangry-expense-tracker
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

### Keyboard Shortcuts

- **Tab**: Move to next field (Shift+Tab for previous)
- **Enter**: Submit transaction when in amount field
- **T**: Set date to today (when in date field)
- **Y**: Set date to yesterday (when in date field)
- **Escape**: Close dropdowns or cancel editing

### Adding a Transaction

1. Select transaction type (Expense/Income) using buttons or keyboard
2. Fill in the form using Tab to navigate between fields:
   - Date (auto-formatted, use T/Y shortcuts)
   - Account (select from dropdown or type to filter)
   - Category (select from dropdown or type to filter)
   - Note (optional description)
   - Amount (numbers only, auto-formatted to Rupiah)
3. Press Enter in the amount field to submit

### Filtering Transactions

- Use the filter tabs (Date/Category/Account) to change grouping
- Use the search box to filter transactions by note, category, or account
- Click on any transaction row to view details

## Project Structure

```
src/
├── App.tsx          # Main application component
├── DatePicker.tsx   # Custom date picker component
├── data.ts          # Transaction data, categories, accounts, and helpers
├── types.ts         # TypeScript interfaces and types
├── App.css          # Global styles
├── index.tsx        # Entry point
└── ...              # Other supporting files
```

## Data Persistence

The application uses the browser's localStorage to persist transactions between sessions. Initial data is loaded from `src/data.ts` and can be cleared by clearing browser storage or modifying the `INITIAL_TRANSACTIONS` array.

## Customization

### Modifying Categories and Accounts

Edit the arrays in `src/data.ts`:
- `EXPENSE_CATEGORIES` and `INCOME_CATEGORIES` for transaction categories
- `ACCOUNTS` for financial accounts (wallet, bank, etc.)
- `CATEGORY_EMOJIS` to associate emojis with categories
- `ACCOUNT_COLORS` to assign colors to accounts

### Styling

The application uses Tailwind CSS. Modify `tailwind.config.js` to customize colors, fonts, or extend the theme.

## Building for Production

Create an optimized production build:
```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.


## Learn More

- [Create React App Documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [date-fns Documentation](https://date-fns.org/docs/Getting-Started)

