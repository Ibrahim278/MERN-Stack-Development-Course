# React Routers and Multiple Pages

This React + Vite exercise demonstrates how to create multiple pages and navigate between them without refreshing the browser.

## What Is a Router?

A router changes which React component is displayed based on the URL in the browser. For example:

| URL | Page |
| --- | --- |
| `/` | Home page |
| `/about` | About page |
| `/contact` | Contact page |
| `/users/1` | User details page for user ID 1 |

React normally creates a single-page application (SPA). Although the URL changes, React Router updates the visible component without requesting a completely new HTML page.

## Install React Router

Install React Router in the Vite project:

```bash
npm install react-router-dom
```

## Create a Basic Router

Wrap the application with `BrowserRouter`, usually in `src/main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

`BrowserRouter` reads and updates the browser URL. It must wrap all components that use routing features.

## Create Multiple Pages

Create page components in a `src/pages` folder:

```text
src/
  pages/
    Home.jsx
    About.jsx
    Contact.jsx
  App.jsx
  main.jsx
```

Each page can be a normal React component:

```jsx
// src/pages/Home.jsx
function Home() {
  return (
    <main>
      <h1>Home</h1>
      <p>Welcome to the React routing lesson.</p>
    </main>
  )
}

export default Home
```

## Define Routes

Use `Routes` and `Route` in `src/App.jsx` to connect URL paths to page components:

```jsx
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  )
}

export default App
```

- `path="/"` defines the base route.
- `index` displays `Home` at the base URL.
- `path="about"` creates `/about`.
- `path="contact"` creates `/contact`.

## Navigate with NavLink

Use `NavLink` for navigation menu links instead of a regular `<a>` element. A normal anchor reloads the page, while `NavLink` performs client-side navigation.

```jsx
import { NavLink } from 'react-router-dom'

function Navigation() {
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  )
}
```

`NavLink` is useful for navigation menus because it knows when its route is active. React Router automatically adds the `active` CSS class to the matched link. It also adds an `aria-current="page"` attribute for accessibility.

The active style can be customized in `App.css`:

```css
.site-header a.active {
  color: #2563eb;
  font-weight: 700;
}
```

Navigation can also provide a custom class with `isActive`:

```jsx
<NavLink
  to="/about"
  className={({ isActive }) => (isActive ? 'active-link' : '')}
>
  About
</NavLink>
```

## Shared Layout and Nested Routes

A layout component keeps shared navigation and structure visible while the nested page component changes. In this project, `Layout` and `Outlet` work together:

```jsx
import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  )
}
```

The routes use nested route syntax:

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="about" element={<About />} />
  <Route path="contact" element={<Contact />} />
</Route>
```

- The parent `<Route>` renders `Layout`.
- `Outlet` renders the matching child route inside `Layout`.
- `index` renders `Home` at `/`.
- `about` renders `About` inside the layout at `/about`.
- `contact` renders `Contact` inside the layout at `/contact`.
- The layout header remains visible on every nested page.

## Navigate Programmatically

Use `useNavigate` when navigation is triggered by code instead of a `NavLink`. The Home page uses it to navigate to the About page:

```jsx
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  function visitAbout() {
    navigate('/about')
  }

  return (
    <button type="button" onClick={visitAbout}>
      Visit About
    </button>
  )
}
```

`useNavigate` must be called from a component inside `BrowserRouter`. Common navigation options include:

```jsx
navigate('/')         // Navigate forward
navigate(-1)          // Navigate to the previous page
navigate('/contact')  // Navigate to a specific route
navigate('/login', { replace: true }) // Replace the history entry
```

## Read Dynamic Route Values with useParams

A dynamic route includes a parameter in the URL. Define the parameter with a colon:

```jsx
<Route path="users/:id" element={<UserDetails />} />
```

The page component reads the parameter with `useParams`:

```jsx
import { useParams } from 'react-router-dom'

function UserDetails() {
  const { id } = useParams()

  return (
    <section>
      <h1>User Details</h1>
      <p>User ID: {id}</p>
    </section>
  )
}

export default UserDetails
```

For `/users/1`, `useParams()` returns an object such as `{ id: '1' }`. Route parameters are strings, even when they represent numbers.

The route parameter can be used to find one item in an array of users:

```jsx
const users = [
  { id: 1, name: 'Ayesha Khan', role: 'Python Developer' },
  { id: 2, name: 'Ali Raza', role: 'UI/UX Designer' },
  { id: 3, name: 'Sara Ahmed', role: 'Intern' },
  { id: 4, name: 'Hamza Noor', role: 'Front-End Developer' },
  { id: 5, name: 'Fatima Zahra', role: 'Full Stack Developer' },
  { id: 6, name: 'Usman Tariq', role: 'AI Developer' },
  { id: 7, name: 'Maham Ali', role: 'Data Scientist' },
  { id: 8, name: 'Ahmed Hassan', role: 'Python Developer' },
  { id: 9, name: 'Zainab Malik', role: 'Front-End Developer' },
  { id: 10, name: 'Bilal Sheikh', role: 'Full Stack Developer' },
]

const { id } = useParams()
const selectedUser = users.find((user) => user.id === Number(id))
```

Links can update the parameter and display another user:

```jsx
<Link to="/users/1">Ayesha Khan</Link>
<Link to="/users/2">Ali Raza</Link>
<Link to="/users/3">Sara Ahmed</Link>
```

## Query Strings

A query string appears after `?` in the URL and is used for optional values such as filters, search terms, sorting, or pagination.

For example:

```text
/users/1?role=Developer
```

- `/users/1` is the route path.
- `?role=Developer` is the query string.
- `role` is the parameter name.
- `Developer` is the parameter value.

Use `useSearchParams` to read and update query parameters:

```jsx
import { useParams, useSearchParams } from 'react-router-dom'

function UserDetails() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const role = searchParams.get('role') || 'All'

  function filterByRole(event) {
    setSearchParams({ role: event.target.value })
  }

  return (
    <>
      <p>User ID: {id}</p>
      <p>Selected role: {role}</p>
      <select value={role} onChange={filterByRole}>
        <option>All</option>
        <option>Developer</option>
        <option>Designer</option>
        <option>Student</option>
      </select>
    </>
  )
}
```

Important query-string concepts:

- `searchParams.get('role')` reads a query parameter.
- `setSearchParams({ role: 'Developer' })` updates the URL to `?role=Developer`.
- `setSearchParams({})` removes the query parameters.
- Query parameter values are strings.
- Query strings do not usually need to match an individual `<Route>`.
- Use route parameters for required records, such as `/users/:id`.
- Use query strings for optional UI state, such as filtering or sorting.

## Handle Unknown Routes

A catch-all route can display a custom not-found page:

```jsx
import { Route, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'

function AppRoutes() {
  return (
    <Routes>
      {/* Existing routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
```

The `*` wildcard matches URLs that do not match another route.

## Running the Project

Install dependencies and start the Vite server:

```bash
npm install
npm run dev
```

Open the URL printed by Vite, then try `/`, `/about`, `/contact`, `/users/1`, and `/users/1?role=Developer`. Use the navigation menu or the Home page button to move between pages.

## Routing Recap

- `BrowserRouter` enables routing.
- `Routes` and `Route` define URL-to-component mappings.
- `NavLink` creates navigation links and identifies the active route.
- `Outlet` renders nested child routes inside a layout.
- `useNavigate` performs navigation from JavaScript.
- `useParams` reads dynamic values from the current URL.
- `useSearchParams` reads and updates query-string values.
- Nested routes share a parent layout while rendering page-specific child components.
- `*` defines a catch-all route for 404 or not-found pages.
