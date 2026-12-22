import { memo, useState } from 'react'
import Child from './Child.jsx'
import './App.css'

const MemoizedChild = memo(Child)

function App() {
  const [name, setName] = useState('Alex')
  const [age, setAge] = useState(25)
  const [parentCount, setParentCount] = useState(0)

  return (
    <main>
      <h1>React.memo</h1>
      <p>
        React.memo skips rendering a child when its props have not changed.
        Open the browser console to see when Child renders.
      </p>

      <section aria-labelledby="child-example-title">
        <h2 id="child-example-title">Memoized child</h2>
        <MemoizedChild name={name} age={age} />

        <div>
          <button type="button" onClick={() => setName('Jordan')}>
            Change name
          </button>{' '}
          <button type="button" onClick={() => setAge((currentAge) => currentAge + 1)}>
            Increase age
          </button>
        </div>
      </section>

      <section aria-labelledby="parent-example-title">
        <h2 id="parent-example-title">Unrelated parent update</h2>
        <p>Parent updates: {parentCount}</p>
        <button
          type="button"
          onClick={() => setParentCount((currentCount) => currentCount + 1)}
        >
          Update parent only
        </button>
        <p>
          This updates App, but Child receives the same name and age, so React
          can skip rendering it.
        </p>
      </section>
    </main>
  )
}

export default App