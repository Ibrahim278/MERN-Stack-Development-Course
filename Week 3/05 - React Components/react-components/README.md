# React Components

React components are reusable, independent pieces of UI. They help divide an application into smaller parts that are easier to understand, maintain, and compose into a complete page.

## Function Components

In modern React, components are commonly JavaScript functions. A component:

- Starts with an uppercase letter, such as `Header` or `Navbar`.
- Returns JSX describing the UI it renders.
- Can be defined in its own file and reused elsewhere.

```jsx
function Header() {
  return (
    <header>
      <h1>Welcome to My React App</h1>
    </header>
  );
}

export default Header;
```

Use an uppercase component name because JSX treats lowercase tags such as `<header>` as built-in HTML elements.

## Importing and Rendering Components

Export a component from its file, then import it where it is needed. Render a component using JSX syntax:

```jsx
import Header from './Header.jsx';

function App() {
  return (
    <>
      <Header />
      <p>Welcome to the application.</p>
    </>
  );
}
```

Use `<Header />` to let React render the component. Do not call it like a regular function with `Header()`.

## Component Composition

Components can be combined to build a larger UI. The `App` component in this example composes a navigation bar, header, and footer:

```jsx
import Navbar from './Navbar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

function App() {
  return (
    <>
      <Navbar />
      <h2>Welcome to My React App</h2>
      <Header />
      <Footer />
    </>
  );
}
```

This creates a component tree: `App` is the parent, and `Navbar`, `Header`, and `Footer` are its children. Each component focuses on its own part of the interface.

## Reuse and Props

A component can be rendered multiple times. Props let a parent pass data to a child so the same component can display different content:

```jsx
function Greeting({ name }) {
  return <p>Hello, {name}!</p>;
}

function App() {
  return (
    <>
      <Greeting name="Amina" />
      <Greeting name="Sam" />
    </>
  );
}
```

Props are read-only inputs to a component. If a component needs to change data over time, use state rather than modifying its props.

## Good Practices

- Give components clear, descriptive PascalCase names.
- Keep each component focused on a meaningful part of the UI.
- Extract repeated or complex interface sections into components.
- Use props to configure reusable components.
- Keep components in separate files when that makes the project easier to navigate.

## Run the Project

```bash
npm install
npm run dev
```

Learn more in the [React documentation on your first component](https://react.dev/learn/your-first-component).
