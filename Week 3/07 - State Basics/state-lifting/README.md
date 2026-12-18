# Lifting State Up in React

State lifting is the practice of moving state to a common parent when multiple components need to read or update the same data. The parent becomes the single source of truth and shares the state with its children through props.

## Why Lift State?

Imagine a counter with two separate components: one displays the current count and another increments it. If the count is stored only inside one child, the other child cannot directly access that state. Move the state to their closest common parent, then:

- Pass the current value down to the display component.
- Pass a callback down to the button component.
- Let the parent update its state when the callback is called.

This keeps both components in sync without duplicating the count.

## Data Down, Events Up

React commonly uses a one-way data flow:

1. The parent owns the state.
2. The parent passes data to children as props.
3. A child calls a callback prop to request a change.
4. The parent updates its state, causing React to render the new value.

Children should not try to modify their parent's state directly. They communicate the requested change through a callback.

## Counter Example

The `CounterDisplay` component receives a `count` prop, and `CounterButton` receives an `onIncrement` callback. A parent can connect them like this:

```jsx
import { useState } from 'react';
import CounterButton from './components/CounterButton';
import CounterDisplay from './components/CounterDisplay';

function App() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount((currentCount) => currentCount + 1);
  }

  return (
    <>
      <CounterDisplay count={count} />
      <CounterButton onIncrement={handleIncrement} />
    </>
  );
}
```

`CounterDisplay` renders the value it receives:

```jsx
function CounterDisplay({ count }) {
  return <h1>Counter: {count}</h1>;
}
```

`CounterButton` calls the callback when clicked:

```jsx
function CounterButton({ onIncrement }) {
  return (
    <button type="button" onClick={onIncrement}>
      Increment
    </button>
  );
}
```

When the button is clicked, the callback runs in the parent and updates `count`. React then passes the new value to `CounterDisplay`.

## Key Takeaways

- Lift state to the closest common ancestor that needs to coordinate it.
- Keep each piece of state in one place instead of duplicating it across siblings.
- Pass state down through props and pass event handlers down as callback props.
- Use a functional state update, such as `setCount((currentCount) => currentCount + 1)`, when the next value depends on the previous one.

## Run the Project

```bash
npm install
npm run dev
```

For more information, see the [React documentation on sharing state between components](https://react.dev/learn/sharing-state-between-components).
