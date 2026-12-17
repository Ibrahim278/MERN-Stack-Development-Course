
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [eventDetails, setEventDetails] = useState('')

  function handleClick() {
    setCount((currentCount) => currentCount + 1)
  }

  function handleAdd(amount) {
    setCount((currentCount) => currentCount + amount)
  }

  function handleSyntheticEvent(event) {
    setEventDetails(
      `React event: ${event.type}; target: ${event.currentTarget.tagName}; native event: ${event.nativeEvent.type}`,
    )
  }

  return (
    <div className="App">
      <h1>Events in React</h1>
      <p>Count: {count}</p>

      <section>
        <h2>Pass a function reference</h2>
        <code>onClick=&#123;handleClick&#125;</code>
        <p>React calls the handler when you click the button.</p>
        <button type="button" onClick={handleClick}>
          Increment (function reference)
        </button>
      </section>

      <section>
        <h2>Call a function from an event handler</h2>
        <code>onClick=&#123;() =&gt; handleClick()&#125;</code>
        <p>The arrow function calls the handler after the click.</p>
        <button type="button" onClick={() => handleClick()}>
          Increment (deferred function call)
        </button>
      </section>

      <section>
        <h2>Pass a value to an event handler</h2>
        <code>onClick=&#123;() =&gt; handleAdd(5)&#125;</code>
        <p>The arrow function passes 5 to the handler when clicked.</p>
        <button type="button" onClick={() => handleAdd(5)}>
          Add 5
        </button>
      </section>

      <section>
        <h2>Synthetic events</h2>
        <p>React provides a consistent event object to this handler.</p>
        <button type="button" onClick={handleSyntheticEvent}>
          Inspect click event
        </button>
        {eventDetails && <p aria-live="polite">{eventDetails}</p>}
      </section>

      <p>
        Avoid <code>onClick=&#123;handleClick()&#125;</code>: it calls the
        handler immediately during rendering instead of waiting for a click.
      </p>
    </div>
  )
}

export default App
