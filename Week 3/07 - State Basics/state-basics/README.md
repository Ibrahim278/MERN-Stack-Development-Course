# React State Basics

State is data that a component remembers between renders. When state changes, React renders the component again so the UI reflects the latest value. Use state for values that change in response to user actions, such as text input, counters, or whether a panel is open.

## The `useState` Hook

Import `useState` from React and call it inside a function component:

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
```

`useState` returns an array containing:

1. The current state value (`count`).
2. A setter function (`setCount`) used to request an update.

The value passed to `useState` (`0` in this example) is the initial state. Call the setter to update state; do not change the state variable directly.

## Updating from the Previous State

When the next value depends on the current value, pass an updater function to the setter. React supplies the previous state to that function:

```jsx
setCount((previousCount) => previousCount + 1);
```

This form reliably applies updates based on the latest state value.

## State with a Text Input

The app's text input uses state to keep the input value in sync with React. This is called a controlled input:

```jsx
import { useState } from 'react';

function App() {
  const [name, setName] = useState('');

  return (
    <input
      type="text"
      value={name}
      onChange={(event) => setName(event.target.value)}
    />
  );
}
```

- `value={name}` displays the current state in the input.
- `onChange` runs whenever the user types.
- `setName` stores the new text and causes React to render with the updated value.

## State Can Hold Different Types

State can store any JavaScript value, including strings, numbers, booleans, arrays, and objects:

```jsx
const [isOpen, setIsOpen] = useState(false);
const [items, setItems] = useState([]);
const [user, setUser] = useState({ name: '', age: 0 });
```

When updating arrays or objects, create a new value instead of mutating the existing state:

```jsx
setItems((previousItems) => [...previousItems, 'New item']);
setUser((previousUser) => ({ ...previousUser, name: 'Avery' }));
```

## Rules for Using State

- Call `useState` at the top level of a function component or a custom Hook, not inside conditions, loops, or nested functions.
- Use the setter function to update state.
- State updates schedule a render; they do not immediately change the state value in the currently running function.

## Run the Project

From this directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

To check the project:

```bash
npm run lint
npm run build
```
