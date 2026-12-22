# Week 3 — React Fundamentals and Application Patterns

Week 3 introduces React and Vite, then builds up from JSX and components to
props, state, events, forms, and API-driven interfaces. It also covers
navigation with React Router, sharing values with Context, and designing
reusable components.

## Learning goals

- Set up and understand the structure of a React + Vite project.
- Create components and render data with JSX and props.
- Manage interactive state and handle events and controlled forms.
- Represent loading, error, empty, and success states in the UI.
- Use effects to synchronize with browser APIs and fetch data.
- Build multiple routes and share state through React Context.
- Compose reusable components with clear props and responsibilities.

## Lessons

### 1. React project setup

`01 - React Project Setup` introduces React in a Vite application. React
provides the component and rendering model; Vite provides the development
server, fast reloads, and production build. The project entry point mounts the
app in the HTML document.

### 2. React project structure

`02 - React Project Structure` explores the files in a typical Vite React
project: `index.html`, `src/main.jsx`, the root `App.jsx`, styles, assets, and
project configuration. `main.jsx` creates the React root, while `App.jsx`
composes the page.

### 3. Installing Tailwind CSS in React

`03 - Installing Tailwind CSS in React` applies Tailwind CSS utilities within
JSX. It connects the styling approach from Week 1 to a React project and
demonstrates composing utility classes in a component.

### 4. JSX syntax

`04 - JSX Syntax` introduces JSX, a syntax extension used to describe UI in
JavaScript. JSX expressions go inside braces, elements must be properly
structured, and JavaScript naming conventions apply to many attributes (for
example, `className`). JSX is transformed by the build tooling before it runs
in the browser.

### 5. React components

`05 - React Components` splits an interface into focused function
components. The example separates elements such as a header, navigation, and
footer, then composes them into an app. Components make it easier to organize
and reuse interface pieces.

### 6. Props in React

`06 - Props in React` demonstrates passing data from parent components to
children. Props can be values, objects, or callback functions; child
components use them to render content or request an action from a parent.
Props are inputs to a component and should be treated as read-only.

### 7. State basics

`07 - State Basics` demonstrates `useState` for values that change over time,
including counters, controlled inputs, arrays, and objects. A setter schedules
a render with the new value. When a new value depends on the previous one, use
the functional updater form. The lesson also includes separate examples of
lifting state to a common parent and updating object state.

### 8. Events in React

`08 - Events in React` introduces JSX event props such as `onClick` and
event-handler functions. Pass a function to an event prop rather than calling
it during render. Event handlers can update state, and React renders the UI
from the updated state.

### 9. React forms

`09 - React Forms` covers controlled inputs whose values are kept in React
state. It demonstrates handling form submission with `onSubmit`,
`event.preventDefault()`, and validation, and managing multiple fields with a
shared change handler. Text inputs, checkboxes, selects, and other form
elements use their appropriate `value` or `checked` properties.

### 10. Handling UI states

`10 - Handling UI States` models interface outcomes explicitly instead of
manipulating the DOM directly. The examples cover interaction state and common
data states: idle, loading, error, empty, and success. Distinguish an empty
result from a failed request, give users useful feedback, and provide recovery
actions such as retrying.

### 11. `useEffect` basics

`11 - useEffect Basics` introduces effects for synchronizing with systems
outside React, such as the document title, window resize events, and network
requests. It explains dependency arrays and cleanup functions. Handle user
actions in event handlers, and calculate values during rendering when they do
not require synchronization with an external system.

### 12. API integration in React

`12 - API Integration in React` fetches JSONPlaceholder user data and displays
it as reusable cards. It combines `useEffect`, `useState`, `fetch()`, controlled
search, list rendering, stable keys, and loading/error handling. The example
also uses `AbortController` to cancel an unfinished request during cleanup.

### 13. React Router

`13 - React Routers` builds a single-page application with multiple URL-based
pages. It introduces `BrowserRouter`, `Routes`, and `Route`, then covers
navigation with `NavLink` and `useNavigate`, shared layouts with nested routes
and `Outlet`, dynamic route values with `useParams`, query strings with
`useSearchParams`, and a catch-all not-found route.

### 14. API basics: React Context

`14 - API Basics` introduces the React Context API for sharing a value through
a component tree without passing props through every intermediate component.
The theme example creates a Context, provides theme state and a toggle from a
provider, then reads or updates that shared value in the navbar, home, and
profile components. Use Context for genuinely shared values; ordinary
parent-to-child data can remain in props.

### 15. Reusable components

`15 - Reusable Components` develops flexible UI building blocks using props
and composition. Examples cover default prop values, forwarding native props,
callback props, `children`, named content areas, object prop spreading, and
render props for lists. Components should have a clear responsibility and use
stable keys when rendering collections.

## Core React data flow

1. A component renders JSX from its current props and state.
2. A parent passes data to children through props.
3. A child calls a callback prop to request a parent-owned update.
4. A state update causes React to render the affected UI again.
5. Context can provide widely shared values to descendants.
6. Effects synchronize with external systems after rendering.

Prefer local state when one component owns a value. When multiple siblings
need to coordinate, lift state to their closest common parent. Use Context when
many descendants need the same shared value and passing props through every
level becomes cumbersome.

## Run the React lessons

The React lessons are independent Vite projects. Change into a lesson's
project directory, then install dependencies and start its development server.
For example:

```bash
cd "Week 3/07 - State Basics/state-basics"
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Stop the
server with `Ctrl+C`. Most lesson projects also provide these checks:

```bash
npm run lint
npm run build
```

The React Router lesson includes `react-router-dom` in its project
dependencies. Use each project's own `package.json` scripts as the source of
truth for available commands.

## Suggested practice

1. Split a page into a parent and two child components, then pass data and a
   callback through props.
2. Make a controlled form with at least two fields and prevent the default
   browser submission.
3. Add loading, error, empty, and success UI to an API-driven component.
4. Add a route parameter and display the matching item on a detail page.
5. Move a shared theme value into Context and consume it in more than one
   component.
