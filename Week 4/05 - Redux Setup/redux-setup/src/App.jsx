import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from './features/counter/counterSlice'
import './App.css'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <main id="center">
      <h1>Redux Counter</h1>
      <p>Count: {count}</p>
      <div>
        <button
          className="counter"
          type="button"
          onClick={() => dispatch(decrement())}
        >
          Decrease
        </button>
        <button
          className="counter"
          type="button"
          onClick={() => dispatch(increment())}
        >
          Increase
        </button>
      </div>
    </main>
  )
}

export default App
