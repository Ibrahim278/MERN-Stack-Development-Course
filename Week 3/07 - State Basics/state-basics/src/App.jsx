import {useState} from 'react'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//     <h1>Count: {count}</h1>
//     <button onClick={() => setCount(count + 1)}>Increment</button>
//     <button onClick={() => setCount(count - 1)}>Decrement</button>
//     </>
//   )
// }



// export default App

function App() {
  const [name, setName] = useState("");

  return (
    <>
    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
    </>
  );
}
  export default App