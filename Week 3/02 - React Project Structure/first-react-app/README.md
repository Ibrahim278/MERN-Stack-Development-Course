# React Project Structure

This project demonstrates the basic folder and file structure of a React application created with Vite.

## Project Structure

```text
first-react-app/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Important Files and Folders

### `public`

Contains static files that are served directly by Vite. Files in this folder keep their original URLs and do not need to be imported into a React component.

- `favicon.svg` — the browser tab icon.
- `icons.svg` — SVG icons referenced by `App.jsx`.

### `src`

This is the main application folder. Most React source code is written here.

- `main.jsx` — the JavaScript entry point. It finds the `root` element in `index.html` and renders `App.jsx` inside React's `StrictMode`.
- `App.jsx` — the top-level React component. It contains the page markup and component state.
- `App.css` — component-specific styles for `App.jsx`.
- `index.css` — global styles applied to the application.
- `assets/` — images and logos imported by components. Vite processes these files during the build.

### Root Configuration

- `index.html` — the HTML page loaded by the browser. It contains the `<div id="root"></div>` mount point and loads `src/main.jsx`.
- `package.json` — defines project dependencies and npm scripts.
- `vite.config.js` — configures Vite and enables the React plugin.
- `eslint.config.js` — defines the ESLint rules used to check the source code.
- `.gitignore` — lists files and folders that Git should ignore.

## How the App Starts

1. Vite loads `index.html`.
2. `index.html` loads `src/main.jsx`.
3. `main.jsx` mounts the `App` component into the element with `id="root"`.
4. `App.jsx` renders the user interface and uses `App.css` and global styles for its appearance.

## Available Commands

Run these commands from the project folder:

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run preview` serves the production build locally.
- `npm run lint` checks the source code with ESLint.
