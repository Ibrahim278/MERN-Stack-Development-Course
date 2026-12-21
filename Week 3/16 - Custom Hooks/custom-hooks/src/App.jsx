import './App.css'
import { useCounter } from './hooks/useCounter.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useTheme } from './hooks/useTheme.js'
import { useToggle } from './hooks/useToggle.js'

function ThemeStatus() {
  const { theme } = useTheme()

  return (
    <p>
      Shared theme: <strong>{theme}</strong>
    </p>
  )
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const nextTheme = theme === 'light' ? 'dark' : 'light'

  return (
    <button
      type="button"
      aria-pressed={theme === 'dark'}
      onClick={toggleTheme}
    >
      Switch to {nextTheme} theme
    </button>
  )
}

function App() {
  const { count, increment, decrement, reset } = useCounter(10)
  const [name, setName] = useLocalStorage('student-name', 'Student')
  const { isOn, toggle, turnOn, turnOff } = useToggle(false)
  const { theme } = useTheme()

  return (
    <main className="lesson" data-theme={theme}>
      <header>
        <p className="eyebrow">Custom Hooks</p>
        <h1>Reuse stateful behavior</h1>
      </header>

      <section className="card">
        <h2>useCounter</h2>
        <p className="count">{count}</p>
        <div className="controls">
          <button type="button" onClick={decrement}>Decrement</button>
          <button type="button" onClick={reset}>Reset</button>
          <button type="button" onClick={increment}>Increment</button>
        </div>
      </section>

      <section className="card">
        <h2>useLocalStorage</h2>
        <label htmlFor="student-name">Student name</label>
        <input
          id="student-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <p>
          Saved value: <strong>{name}</strong>
        </p>
      </section>

      <section className="card">
        <h2>useToggle</h2>
        <p>
          Independent state: <strong>{isOn ? 'ON' : 'OFF'}</strong>
        </p>
        <div className="controls">
          <button type="button" onClick={turnOff}>Turn off</button>
          <button type="button" onClick={toggle}>Toggle</button>
          <button type="button" onClick={turnOn}>Turn on</button>
        </div>
      </section>

      <section className="card">
        <h2>useTheme + Context API</h2>
        <ThemeStatus />
        <p>
          The status and toggle components read and update the same context
          value.
        </p>
        <div className="controls">
          <ThemeToggle />
        </div>
      </section>
    </main>
  )
}

export default App
