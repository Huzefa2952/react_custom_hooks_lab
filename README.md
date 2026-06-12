# Form Storage Application

A React application that demonstrates persistent form data using custom hooks and localStorage.

## Features

- **Persistent Form Data**: Form inputs are automatically saved to browser localStorage
- **Custom Hook Implementation**: Uses a reusable `useLocalStorage` hook for state management
- **Instant Persistence**: Data persists immediately without requiring form submission
- **Refresh-Resistant**: Form data remains after page refreshes or browser restarts

## How It Works

The application includes a service form with two fields:
- **Name**: User's name input
- **Service Number**: Service identification number

Both fields automatically save their values to localStorage as you type, ensuring no data loss during navigation or unexpected page refreshes.

## Technical Implementation

### Custom Hook: `useLocalStorage`
- Manages localStorage read/write operations
- Provides React state-like interface
- Handles error cases gracefully
- Supports both string and object storage

### Form Component
- Uses the custom hook for persistent state
- Controlled inputs with real-time updates
- Clean, accessible form design

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test
```

## Usage

1. Open the application in your browser
2. Enter your name and service number
3. Refresh the page - your data will still be there!
4. The form data persists until you clear your browser's localStorage

## Technologies Used

- React 18
- Custom Hooks
- localStorage API
- Vite (build tool)
- Vitest (testing framework)
