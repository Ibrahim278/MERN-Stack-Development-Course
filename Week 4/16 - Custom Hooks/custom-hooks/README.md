# Custom Hooks

Custom Hooks are reusable JavaScript functions that combine React Hooks and
stateful behavior. They help share logic between components without duplicating
the same `useState`, `useEffect`, or event-handling code.

## What is a Custom Hook?

A Custom Hook is a function whose name starts with `use` and that calls React
Hooks inside it.

```jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)

  const increment = () => setCount((current) => current + 1)
  const decrement = () => setCount((current) => current - 1)
  const reset = () => setCount(initialValue)

  return { count, increment, decrement, reset }
}
```

Rules for Custom Hooks:

1. Start the function name with `use`, such as `useCounter`.
2. Call Custom Hooks or built-in Hooks only in React components or other Hooks.
3. Call Hooks at the top level, not inside conditions or loops.
4. Keep the Hook focused on one responsibility.

## `useCounter`

`useCounter` extracts counter state and actions from the UI.

```jsx
import { useCounter } from './hooks/useCounter.js'

function CounterExample() {
  const { count, increment, decrement, reset } = useCounter(10)

  return (
    <section>
      <p>{count}</p>
      <button type="button" onClick={decrement}>Decrement</button>
      <button type="button" onClick={reset}>Reset</button>
      <button type="button" onClick={increment}>Increment</button>
    </section>
  )
}
```

The Hook owns the state transitions, while the component owns the presentation.

## `useLocalStorage`

`useLocalStorage` synchronizes state with a browser `localStorage` key.

```jsx
import { useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const savedValue = localStorage.getItem(key)

    if (savedValue !== null) {
      try {
        return JSON.parse(savedValue)
      } catch {
        return initialValue
      }
    }

    return initialValue
  })

  const updateValue = (nextValue) => {
    setValue((currentValue) => {
      const resolvedValue =
        typeof nextValue === 'function'
          ? nextValue(currentValue)
          : nextValue

      localStorage.setItem(key, JSON.stringify(resolvedValue))
      return resolvedValue
    })
  }

  return [value, updateValue]
}
```

Use it like a state pair:

```jsx
const [name, setName] = useLocalStorage('student-name', 'Student')

<input value={name} onChange={(event) => setName(event.target.value)} />
```

This example reads the saved value during initialization and updates
`localStorage` whenever the state value changes.

## Independent hook state

Calling a Custom Hook more than once creates a separate state instance for each
call. Hooks share logic, not state values.

```jsx
import { useToggle } from './hooks/useToggle.js'

function ToggleExample() {
  const firstToggle = useToggle(false)
  const secondToggle = useToggle(false)

  return (
    <section>
      <p>First: {firstToggle.isOn ? 'ON' : 'OFF'}</p>
      <p>Second: {secondToggle.isOn ? 'ON' : 'OFF'}</p>
      <button type="button" onClick={firstToggle.toggle}>
        Toggle first only
      </button>
    </section>
  )
}
```

Calling `useToggle` twice creates two independent `useState` values. Updating
the first toggle does not update the second toggle.

The project implementation is in `src/hooks/useToggle.js`:

```jsx
import { useState } from 'react'

export function useToggle(initialValue = false) {
  const [isOn, setIsOn] = useState(initialValue)

  const toggle = () => setIsOn((currentValue) => !currentValue)
  const turnOn = () => setIsOn(true)
  const turnOff = () => setIsOn(false)

  return { isOn, toggle, turnOn, turnOff }
}
```

## Hook return patterns

A Custom Hook can return:

- A value
- An array for state-like APIs
- An object for a named, descriptive API

```jsx
// Value
const width = useWindowWidth()

// Array
const [name, setName] = useLocalStorage('student-name', 'Student')

// Object
const { count, increment, decrement, reset } = useCounter(10)
```

Use an object when the returned values have several independent actions. Arrays
can be convenient when the Hook behaves like `useState`.

## Project files

- `src/hooks/useCounter.js` - reusable counter state and actions
- `src/hooks/useLocalStorage.js` - browser storage state
- `src/hooks/useToggle.js` - independent toggle state
- `src/hooks/useTheme.js` - reads shared theme state from Context
- `src/context/ThemeContext.js` - creates the shared theme context
- `src/context/ThemeProvider.jsx` - provides shared theme state
- `src/App.jsx` - demonstrates local and context-backed Hooks
- `src/main.jsx` - wraps the app in `ThemeProvider`
- `src/App.css` - styles the hook examples

## Organizing multiple Custom Hooks

Keep each Hook in its own file so it can be imported independently. As a project
grows, group shared providers and context definitions separately from Hooks:

```text
src/
  hooks/
    useCounter.js
    useLocalStorage.js
    useToggle.js
    useTheme.js
  context/
    ThemeContext.js
    ThemeProvider.jsx
  App.jsx
  main.jsx
```

The `hooks` folder contains reusable behavior. A context folder contains shared
providers and the context they expose. A Hook can use other Hooks, including
`useContext`, to provide components with a simpler API.

## Custom Hooks with the Context API

Use the Context API when multiple components need the same state. Unlike calling
a stateful Custom Hook in two components, reading from the same Context Provider
gives those components access to the same shared value.

Create the context in `src/context/ThemeContext.js`:

```jsx
import { createContext } from 'react'

export const ThemeContext = createContext(null)
```

Put the provider in `src/context/ThemeProvider.jsx`:

```jsx
import { useState } from 'react'
import { ThemeContext } from './ThemeContext.js'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((currentTheme) => currentTheme === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
```

Make a Custom Hook in `src/hooks/useTheme.js` to keep context access in one
place and report a missing provider clearly:

```jsx
import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext.js'

export function useTheme() {
  const context = useContext(ThemeContext)

  if (context === null) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}
```

Wrap the application once in `src/main.jsx`:

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
```

Components beneath the provider can call the same Hook:

```jsx
function ThemeButton() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button type="button" onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  )
}
```

Use local state inside a Custom Hook when each caller should have independent
state. Use Context when separate components need to read or update one shared
state value, and keep the provider above all components that consume it.

## Run the project

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build
npm run lint
```
