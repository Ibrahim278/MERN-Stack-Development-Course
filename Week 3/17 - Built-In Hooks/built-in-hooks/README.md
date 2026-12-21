# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Built-in Hook: `useRef`

`useRef` creates an object whose `current` property can hold a value between
renders. Updating `ref.current` does not trigger a re-render, so use a ref for
values that should persist but do not need to update the UI. Refs can also point
to DOM elements.

### Accessing a DOM element

Attach a ref to an input to focus it from an event handler:

```jsx
import { useRef } from 'react'

function SearchBox() {
  const inputRef = useRef(null)

  function focusInput() {
    inputRef.current?.focus()
  }

  return (
    <div>
      <input ref={inputRef} aria-label="Search" />
      <button type="button" onClick={focusInput}>
        Focus search
      </button>
    </div>
  )
}
```

React sets `inputRef.current` to the input element after it is mounted. The
optional chaining avoids calling `focus()` when the ref is not yet attached.

Use `useState` when a value changing should update the rendered UI. Use
`useRef` for values such as DOM nodes or timer IDs that need to persist without
causing a render. Avoid reading or changing `ref.current` while rendering;
access it from event handlers or Effects instead.

### Keeping a mutable value

This example increments a ref without rendering, then copies its current value
to state only when the user asks to display it:

```jsx
const clickCountRef = useRef(0)
const [displayedCount, setDisplayedCount] = useState(0)

function incrementRefValue() {
  clickCountRef.current += 1
}

function showRefValue() {
  setDisplayedCount(clickCountRef.current)
}
```

The app demonstrates both `useRef` examples interactively in `src/App.jsx`.
Start it with `npm run dev`.

## Built-in Hook: `useMemo`

`useMemo` caches the result of a calculation between renders. React recalculates
the value when one of the dependencies changes. It is a performance
optimization—not a way to make code work correctly—and is most useful when a
calculation is expensive or when a stable value helps avoid unnecessary work.

### Filtering a product list

```jsx
import { useMemo, useState } from 'react'

const products = ['Keyboard', 'Monitor', 'Mouse', 'Webcam']

function ProductSearch() {
  const [query, setQuery] = useState('')

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return products.filter((product) =>
      product.toLowerCase().includes(normalizedQuery),
    )
  }, [query])

  return (
    <section>
      <label htmlFor="product-search">Search products</label>
      <input
        id="product-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul>
        {filteredProducts.map((product) => (
          <li key={product}>{product}</li>
        ))}
      </ul>
    </section>
  )
}
```

Here, the filtered list is recalculated when `query` changes. `products` is
declared outside the component, so it does not change between renders and does
not need to be a dependency. If the calculation uses props or values created
inside the component, include those reactive values in the dependency array.
For a small list like this, memoization is not necessary in a real app; the
example demonstrates the Hook's API. The running app includes this searchable
product-list example as well; start it with `npm run dev`.

## Built-in Hook: `useCallback`

`useCallback` caches a function between renders. React returns the same
function until one of its dependencies changes. This is useful when passing a
callback to a memoized child, because a new function on every render can cause
that child to render again.

### Syntax

```jsx
const cachedFunction = useCallback(() => {
  // Function body
}, [dependency1, dependency2])
```

Include every reactive value used by the function in the dependency array.
`useCallback` is a performance optimization; it should not be required for the
correctness of your code.

The running app demonstrates a stable callback passed to a memoized child and
a counter callback using a functional state updater. See `src/App.jsx` and run
the examples with `npm run dev`.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
