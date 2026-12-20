# React Context API

This lesson demonstrates how React shares state between components with the
Context API. The example uses a theme context so that a navbar, home page, and
profile component can all read or update the same value without prop drilling.

## What is Context?

Context provides a way to pass data through a component tree without manually
passing props from a parent to every child. It is useful for values needed by
many components, such as:

- Theme or language settings
- Authenticated user information
- Application configuration
- Global shopping-cart state

Use props for normal parent-to-child data and Context for genuinely global or
widely shared state.

## Core concepts

### 1. `createContext`

`createContext` creates a Context object.

```jsx
export const ThemeContext = createContext(null)
```

### 2. Provider

A Provider supplies the Context value to all components below it in the tree.
This project wraps the application in `ThemeProvider` from `main.jsx`.

```jsx
<ThemeProvider>
  <App />
</ThemeProvider>
```

### 3. `useContext`

Any descendant can read the current value by passing the Context object to
`useContext`.

```jsx
const { theme, toggleTheme } = useContext(ThemeContext)
```

## This project's data flow

1. `ThemeProvider` stores `theme` with `useState`.
2. `ThemeProvider` provides `{ theme, toggleTheme }`.
3. `Navbar` calls `toggleTheme` when the theme button is selected.
4. `Home` and `Profile` read the updated `theme` with `useContext`.
5. The theme value updates the `data-theme` attribute on the document.

## Important files

- `src/context/ThemeContextObject.jsx` - creates the theme context
- `src/context/ThemeContext.jsx` - provides the theme state
- `src/main.jsx` - wraps the application in `ThemeProvider`
- `src/page/Navbar.jsx` - consumes and updates the theme
- `src/page/Home.jsx` - consumes the theme value
- `src/page/Profile.jsx` - demonstrates context consumption in another component
- `src/App.jsx` - composes the lesson components

## Run the project

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
