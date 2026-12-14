# Setting Up a React Project

This project uses React with Vite. React builds the user interface from components, while Vite provides the development server and production build tools.

## Prerequisites

Install [Node.js](https://nodejs.org/) (which includes npm). Check that both commands are available:

```bash
node --version
npm --version
```

## Create a React Project

To create a new React project with Vite, run:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
```

The template creates the starter files and declares the required packages. `npm install` downloads them into `node_modules` and creates or updates `package-lock.json`.

## Start the Development Server

Run this from the project directory:

```bash
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`) to view the app. Vite refreshes the browser as you edit and save files.

## React Packages in This Project

- `react` provides React components and hooks.
- `react-dom` renders React components in the browser.
- `vite` runs the development server and builds the app.
- `@vitejs/plugin-react` enables React support in Vite.

These packages are listed in `package.json`. For an existing checkout, install them with `npm install` rather than creating the project again.

## Useful Commands

```bash
npm run dev      # Start the development server
npm run build    # Create an optimized production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Check the code with ESLint
```
