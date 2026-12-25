import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTen,
  decrement,
  increment,
  incrementByAmount,
  reset,
  setValue,
} from './features/counter/counterSlice'
import './App.css'

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  const [amount, setAmount] = useState(5)

  const handleAmountChange = (event) => {
    setAmount(Number(event.target.value))
  }

  return (
    <main id="center">
      <h1>Redux Counter</h1>
      <p>Count: {count}</p>
      <div className="counter-actions">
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
        <button
          className="counter"
          type="button"
          onClick={() => dispatch(addTen())}
        >
          Add 10
        </button>
        <button
          className="counter"
          type="button"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>
      <div className="amount-actions">
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          type="number"
          value={amount}
          onChange={handleAmountChange}
        />
        <button
          className="counter"
          type="button"
          onClick={() => dispatch(incrementByAmount(amount))}
          disabled={!Number.isFinite(amount)}
        >
          Add Amount
        </button>
        <button
          className="counter"
          type="button"
          onClick={() => dispatch(setValue(amount))}
          disabled={!Number.isFinite(amount)}
        >
          Set Count
        </button>
      </div>
    </main>
  )
}

export default App
