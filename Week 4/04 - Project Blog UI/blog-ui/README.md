# Neural Notes — AI & Technology Blog

A responsive React blog UI focused on artificial intelligence and technology. The project brings together semantic HTML, responsive CSS, JavaScript data handling, React components and hooks, routing, controlled forms, browser storage, and API integration.

## What you'll build

- An editorial home page with a featured story and AI/technology article feed
- Reusable header, hero, blog list, blog card, and footer components
- Article bylines under Ibrahim Irfan, article details, and topic categories
- Search, a category dropdown, title/recency sorting, and numbered pagination
- An Add Blog editor that accepts an optional image URL and saves new stories locally
- Saved stories stored in local storage
- Loading, empty, and error states while articles load from JSON
- A controlled newsletter form with inline feedback
- Responsive styling with CSS variables, Grid, and Flexbox

Starter articles are loaded from `public/posts.json`; new articles are saved to this browser's local storage and use the author name Ibrahim Irfan. No backend or API key is required. Cover images are hosted by Unsplash. The newsletter form is a front-end demonstration and does not send or store email addresses.

## Prerequisites

- Node.js and npm (use a current Node.js LTS release)
- A code editor and web browser
- Basic familiarity with HTML, CSS, JavaScript, and the terminal

## Run the project

From the `blog-ui` directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the server with `Ctrl+C`.

Useful checks:

```bash
npm test
npm run lint
npm run build
npm run preview
```

## Build workflow

The source files contain the completed example. Follow these steps to understand, rebuild, or extend the project.

### 1. Scaffold a React project with Vite

For a new project, create the Vite React starter and install its dependencies:

```bash
npm create vite@latest blog-ui -- --template react
cd blog-ui
npm install
npm install react-router-dom
```

This repository already contains the Vite project and required dependencies. From the project folder, `npm install` restores them from `package.json` and `package-lock.json`.

### 2. Set up the document and React mount point

The browser first loads `index.html`. Its `<div id="root"></div>` is the DOM element React will control. `src/main.jsx` finds that element with `document.getElementById`, creates a React root with `createRoot`, and renders `<App />` inside `StrictMode` and `BrowserRouter`.

Use semantic elements such as `header`, `nav`, `main`, `article`, `aside`, and `footer`. After mounting React, let React render and update the interface instead of manually changing the same DOM nodes.

### 3. Organize the app into reusable components

`src/App.jsx` owns shared data, routes, and state. Components in `src/components/` divide the interface into focused pieces:

```text
src/
├── components/
│   ├── BlogCard.jsx
│   ├── BlogEditor.jsx
│   ├── BlogList.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   └── NewsletterForm.jsx
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   ├── createBlogPost.js
│   ├── createBlogPost.test.js
│   ├── filterPosts.js
│   └── filterPosts.test.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

Each article is an object containing an `id`, `title`, `body`, `category`, `author`, image details, and read time. `BlogList` renders an array of `BlogCard` components with stable keys. Props pass article information and event handlers into reusable child components.

### 4. Create the page with JSX and responsive CSS

`Header`, `Hero`, `BlogList`, `BlogCard`, and `Footer` compose the blog layout. `BlogEditor` provides the Add Blog flow. `src/index.css` defines global styles and AI-inspired design tokens; `src/App.css` defines the component and page styles. CSS Grid and Flexbox create the desktop layout, while media queries adapt navigation, article cards, and the sidebar for smaller screens.

### 5. Add state, events, and forms

`useState` keeps the search query, selected topic, and editor form values in React state. Event handlers respond to typing, selecting a category, saving a story, submitting the newsletter form, and publishing a new blog. The UI is rendered from state rather than manually edited with DOM APIs.

The newsletter is a controlled form: its input value comes from state, `onChange` updates it, and `onSubmit` prevents a page reload and displays a status message. It demonstrates client-side handling only.

### 6. Fetch articles and handle UI states

An effect in `src/App.jsx` fetches the local JSON endpoint at `/posts.json` when the app loads. It checks the response and aborts the request when the effect is cleaned up. The article feed displays loading, error, empty, or success content.

Search and topic filtering are derived from the current articles and controls. Readers can sort the filtered feed by its existing newest-first order, reverse it, or sort titles alphabetically. The feed displays four stories per page and resets to the first page when search, topic, or sort changes. Starter articles do not include publication timestamps, so the recency options use their existing order; newly published local stories appear first.

`POSTS_PER_PAGE` in `src/App.jsx` controls how many stories can be visible on one page. `paginatePosts` uses `Array.prototype.slice(start, end)` to select that page; the start index is included and the end index is excluded. For example, with four stories per page, page two uses `slice(4, 8)` to select the fifth through eighth stories. Number buttons jump directly to a page, and the feed's “Showing x–y of z stories” message confirms the number currently visible.

The pure helpers in `src/utils/filterPosts.js` handle filtering, sorting, and pagination, with focused tests using Node's built-in test runner.

### 7. Add routes and persistent saved stories

`react-router-dom` provides the home (`/`), blog editor (`/write`), article (`/posts/:postId`), and saved (`/saved`) pages. The Add Blog button opens the editor; publishing adds a story attributed to Ibrahim Irfan and navigates to its article page.

`useLocalStorage` is a custom hook that reads and writes saved article IDs and published articles in the browser. The Add Blog editor accepts an optional image URL; leaving it blank uses the default cover image. Refreshing the page preserves saved and published stories locally in the current browser, not in an account.

### 8. Review performance and accessibility

`BlogCard` is wrapped in `memo` to skip unnecessary rerenders when its props have not changed. `useMemo` avoids recalculating filtered posts and categories on every render. These are small examples for learning; profile before applying memoization to larger apps.

Use descriptive image alt text, visible focus styles, labeled form controls, semantic headings, and status/alert roles. Test keyboard navigation and narrow viewport widths in the browser.

### 9. Verify and build

```bash
npm test
npm run lint
npm run build
```

`npm test` checks article filtering and blog creation, `npm run lint` checks the source, and `npm run build` creates the production site in `dist/`. Run `npm run preview` to inspect the production build locally.

## Course concepts in the project

| Course concept | Where to explore it |
|---|---|
| HTML document structure and semantic elements | `index.html`, `src/components/`, `src/App.jsx` |
| CSS variables, Grid, Flexbox, and responsive design | `src/index.css`, `src/App.css` |
| JavaScript objects, arrays, functions, and array methods | `public/posts.json`, `src/utils/filterPosts.js` |
| DOM setup and React rendering | `index.html`, `src/main.jsx` |
| JSX, components, and props | `src/components/` |
| State, events, and forms | `src/App.jsx`, `src/components/NewsletterForm.jsx`, `src/components/BlogEditor.jsx` |
| Effects and asynchronous Fetch API | `src/App.jsx` |
| Loading, empty, and error states | `src/components/BlogList.jsx`, `src/App.jsx` |
| Search, category filtering, sorting, and pagination | `src/App.jsx`, `src/components/BlogList.jsx`, `src/utils/filterPosts.js` |
| React Router | `src/main.jsx`, `src/App.jsx` |
| Custom hooks and local storage | `src/hooks/useLocalStorage.js`, `src/App.jsx` |
| `useMemo` and `React.memo` | `src/App.jsx`, `src/components/BlogCard.jsx` |
| Tests | `src/utils/filterPosts.test.js`, `src/utils/createBlogPost.test.js` |

## Next steps

- Replace `public/posts.json` with a blog API you control.
- Connect the newsletter form to a real service after adding consent, validation, and server-side handling.
- Add author pages and richer article content.
- Add a backend with Express and MongoDB when the course reaches the server and database modules.
