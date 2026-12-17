# React Events

This example demonstrates how React handles events such as button clicks and form interactions.

## What Are Events?

Events are actions triggered by users or the browser, including clicks, typing, submitting a form, scrolling, and hovering. React uses event handlers to run JavaScript when these actions occur.

## Handling an Event

Event handlers are passed as props whose names begin with `on`, such as `onClick`, `onChange`, or `onSubmit`. In this project, the counter button updates state when it is clicked:

```jsx
<button
  type="button"
  onClick={() => setCount((currentCount) => currentCount + 1)}
>
  Count is {count}
</button>
```

- `onClick` defines the event handler.
- The arrow function runs when the button is clicked.
- `setCount` updates the component state.
- React re-renders the component and displays the latest `count`.

## Using an Event Handler Function

You can also define a separate function and pass it to the event prop:

```jsx
function handleIncrement() {
  setCount((currentCount) => currentCount + 1);
}

<button type="button" onClick={handleIncrement}>
  Increment
</button>
```

## Function Reference vs. Function Call

In React event handlers, it is important to distinguish between passing a function reference and calling a function.

| Syntax | Meaning | When it runs |
| --- | --- | --- |
| `onClick={handleIncrement}` | Passes the function reference | When the user clicks |
| `onClick={handleIncrement()}` | Calls the function immediately | During component rendering |

```jsx
// Function reference: React calls handleIncrement after a click.
<button onClick={handleIncrement}>Increment</button>

// Function call: handleIncrement runs now and the returned value is passed to onClick.
<button onClick={handleIncrement()}>Increment</button>
```

For most event handlers, pass a function reference so React can call it in response to the event. Calling the function in JSX during rendering is usually an error unless the function's return value is itself a valid event handler.

## Passing a Value to an Event Handler

To pass your own value to a handler, wrap the call in an arrow function. This prevents the handler from running during rendering and lets you choose the argument passed when the event occurs:

```jsx
function handleAdd(amount) {
  setCount((currentCount) => currentCount + amount);
}

<button type="button" onClick={() => handleAdd(5)}>
  Add 5
</button>
```

Here, `5` is passed as the `amount` argument when the user clicks. Writing `onClick={handleAdd(5)}` would call `handleAdd` immediately during rendering rather than waiting for the click.

## Common React Events

| Event | Common use |
| --- | --- |
| `onClick` | Buttons and clickable elements |
| `onChange` | Input and select value changes |
| `onSubmit` | Form submission |
| `onMouseEnter` | Pointer entering an element |
| `onMouseLeave` | Pointer leaving an element |
| `onKeyDown` | Keyboard key presses |

## Event Objects

React passes an event object to the handler. It contains information about the event and the element that triggered it.

```jsx
function handleChange(event) {
  console.log(event.target.value);
}

<input type="text" onChange={handleChange} />
```

## Synthetic Events

React provides a `SyntheticEvent` object to event handlers. It wraps the browser's native event in a consistent interface, so common properties and methods work similarly across browsers. You can read properties such as `type`, `target`, and `currentTarget`, and access the underlying browser event through `nativeEvent`.

```jsx
function handleClick(event) {
  console.log(event.type); // "click"
  console.log(event.currentTarget.tagName); // "BUTTON"
  console.log(event.nativeEvent); // The browser's native event
}

<button type="button" onClick={handleClick}>
  Inspect event
</button>
```

In this example, `event` is the SyntheticEvent passed by React when the button is clicked. The running app includes a button that displays the event type and target when clicked.

To prevent a form from refreshing the page, call `event.preventDefault()`:

```jsx
function handleSubmit(event) {
  event.preventDefault();
  console.log("Form submitted");
}

<form onSubmit={handleSubmit}>
  <button type="submit">Submit</button>
</form>
```

## Run the Project

```bash
npm install
npm run dev
```
