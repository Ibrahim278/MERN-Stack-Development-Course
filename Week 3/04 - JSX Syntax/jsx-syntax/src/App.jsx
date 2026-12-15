import { Fragment, useState } from 'react'
import './App.css'

function Header({ title }) {
  return <h1>{title}</h1>
}

function Dashboard() {
  return <p>Dashboard: you are logged in.</p>
}

function Login() {
  return <p>Please log in.</p>
}

function Status({ isLoggedIn }) {
  if (isLoggedIn) {
    return <p>Welcome back! (rendered with an if statement)</p>
  }

  return <p>Please log in. (rendered with an if statement)</p>
}

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('Ali')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const items = ['Apple', 'Banana', 'Orange']

  function handleChange(event) {
    setName(event.target.value)
  }

  function handleClick() {
    setCount((previousCount) => previousCount + 1)
  }

  return (
    <main style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px' }}>
      {/* One parent element and a component with an uppercase name */}
      <Header title="JSX Syntax Examples" />

      {/* Expressions inside curly braces */}
      <h2>Hello, {name}</h2>
      <p>{2 + 3}</p>

      {/* A label and input use JSX camelCase attributes */}
      <div className="jsx-example">
        <label htmlFor="name">Name:</label>
        <input id="name" type="text" value={name} onChange={handleChange} />
      </div>

      {/* Inline styles use JavaScript objects and camelCase properties */}
      <p
        style={{
          color: 'red',
          backgroundColor: 'yellow',
          fontSize: '20px',
          padding: '10px',
        }}
      >
        Styled text
      </p>

      {/* Event handlers use camelCase */}
      <button type="button" className="counter" onClick={handleClick}>
        Count is {count}
      </button>

      {/* Lists use map() and unique keys */}
      <h2>Fruit List</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* Conditional rendering with logical AND and a ternary */}
      <button
        type="button"
        className="counter"
        onClick={() => setIsLoggedIn((loggedIn) => !loggedIn)}
      >
        Toggle login
      </button>
      {isLoggedIn && <p>Welcome back!</p>}
      {isLoggedIn ? <Dashboard /> : <Login />}
      <Status isLoggedIn={isLoggedIn} />

      {/* React Fragment shorthand groups elements without adding a DOM element */}
      <>
        <h2>React Fragment Example</h2>
        <p>This heading and paragraph share a fragment instead of a wrapper div.</p>
      </>

      {/* The named Fragment syntax is useful for explicitly imported fragments */}
      <Fragment>
        <h2>Named Fragment Example</h2>
        <p>This content is grouped with a named React Fragment.</p>
      </Fragment>

      {/* User input is rendered safely as text */}
      <p>Entered text: {name}</p>

      {/* Every JSX tag in this example is closed */}
      <br />
      <img
        src="/vite.svg"
        alt="Vite logo"
        width="64"
        height="64"
      />
    </main>
  )
}

export default App
