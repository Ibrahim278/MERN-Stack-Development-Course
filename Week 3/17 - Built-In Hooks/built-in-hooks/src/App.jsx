import { memo, useCallback, useMemo, useRef, useState } from 'react'
import './App.css'

const products = ['Keyboard', 'Monitor', 'Mouse', 'Webcam']

const SaveButton = memo(function SaveButton({ onSave }) {
  return (
    <button type="button" onClick={onSave}>
      Save product
    </button>
  )
})

function App() {
  const inputRef = useRef(null)
  const clickCountRef = useRef(0)
  const [displayedCount, setDisplayedCount] = useState(0)
  const [query, setQuery] = useState('')
  const [productId, setProductId] = useState('keyboard')
  const [saveMessage, setSaveMessage] = useState('')
  const [editorUpdates, setEditorUpdates] = useState(0)
  const [count, setCount] = useState(0)

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return products.filter((product) =>
      product.toLowerCase().includes(normalizedQuery),
    )
  }, [query])

  const handleSave = useCallback(() => {
    setSaveMessage('Saved product ' + productId)
  }, [productId])

  const increment = useCallback(() => {
    setCount((currentCount) => currentCount + 1)
  }, [])

  function focusInput() {
    inputRef.current?.focus()
  }

  function incrementRefValue() {
    clickCountRef.current += 1
  }

  function showRefValue() {
    setDisplayedCount(clickCountRef.current)
  }

  return (
    <main className="lesson">
      <header className="lesson-header">
        <p className="eyebrow">Built-in React Hooks</p>
        <h1>useRef, useMemo, and useCallback</h1>
        <p className="intro">
          Use refs to access DOM elements and retain values between renders.
          Memoize calculations and callbacks with useMemo and useCallback when
          it helps performance.
        </p>
      </header>

      <div className="example-grid">
        <section className="example-card" aria-labelledby="dom-ref-title">
          <h2 id="dom-ref-title">useRef: focus a DOM element</h2>
          <p>
            Attach a ref to the input, then use its DOM method from a button
            event.
          </p>
          <div className="demo-row">
            <input ref={inputRef} aria-label="Search input example" />
            <button type="button" onClick={focusInput}>
              Focus input
            </button>
          </div>
          <pre>
            <code>{`const inputRef = useRef(null)

<input ref={inputRef} />
inputRef.current?.focus()`}</code>
          </pre>
        </section>

        <section className="example-card" aria-labelledby="mutable-ref-title">
          <h2 id="mutable-ref-title">useRef: keep a mutable value</h2>
          <p>
            Updating the ref does not render the component. Read it into state
            when you want to show the latest value.
          </p>
          <p className="value-readout" aria-live="polite">
            Last displayed value: <strong>{displayedCount}</strong>
          </p>
          <div className="demo-actions">
            <button type="button" onClick={incrementRefValue}>
              Increment ref
            </button>
            <button type="button" onClick={showRefValue}>
              Read ref value
            </button>
          </div>
          <pre>
            <code>{`const clickCountRef = useRef(0)

function incrementRefValue() {
  clickCountRef.current += 1
}

function showRefValue() {
  setDisplayedCount(clickCountRef.current)
}`}</code>
          </pre>
        </section>

        <section className="example-card" aria-labelledby="memo-title">
          <h2 id="memo-title">useMemo: filter products</h2>
          <p>
            The filtered list is recalculated when the search query changes.
            Clearing the query shows every product.
          </p>
          <label htmlFor="product-search">Search products</label>
          <input
            className="search-input"
            id="product-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <p className="result-count" aria-live="polite">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
          </p>
          <ul className="product-list">
            {filteredProducts.map((product) => (
              <li key={product}>{product}</li>
            ))}
          </ul>
          <pre>
            <code>{`const filteredProducts = useMemo(() => {
  const normalizedQuery = query.trim().toLowerCase()

  return products.filter((product) =>
    product.toLowerCase().includes(normalizedQuery),
  )
}, [query])`}</code>
          </pre>
        </section>

        <section className="example-card" aria-labelledby="callback-title">
          <h2 id="callback-title">
            useCallback: pass a stable callback to a memoized child
          </h2>
          <p>
            Change the product ID or trigger an unrelated editor update. The
            memoized button receives the same callback until the product ID
            changes.
          </p>
          <label htmlFor="product-id">Product ID</label>
          <input
            className="search-input"
            id="product-id"
            value={productId}
            onChange={(event) => setProductId(event.target.value)}
          />
          <div className="demo-actions">
            <SaveButton onSave={handleSave} />
            <button
              type="button"
              onClick={() => setEditorUpdates((updates) => updates + 1)}
            >
              Re-render editor
            </button>
          </div>
          <p className="value-readout" aria-live="polite">
            Editor updates: <strong>{editorUpdates}</strong>
          </p>
          <p className="result-count" aria-live="polite">
            {saveMessage || 'Save to see the callback use the current product ID.'}
          </p>
          <pre>
            <code>{`const handleSave = useCallback(() => {
  setSaveMessage('Saved product ' + productId)
}, [productId])`}</code>
          </pre>
        </section>

        <section className="example-card" aria-labelledby="callback-counter-title">
          <h2 id="callback-counter-title">
            useCallback: update state with a functional updater
          </h2>
          <p>
            The updater receives the latest count, so the callback does not
            need to capture count in its dependency array.
          </p>
          <p className="value-readout" aria-live="polite">
            Count: <strong>{count}</strong>
          </p>
          <div className="demo-actions">
            <button type="button" onClick={increment}>
              Increment
            </button>
          </div>
          <pre>
            <code>{`const increment = useCallback(() => {
  setCount((currentCount) => currentCount + 1)
}, [])`}</code>
          </pre>
        </section>
      </div>
    </main>
  )
}

export default App
