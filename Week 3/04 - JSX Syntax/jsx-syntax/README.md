# JSX Syntax

JSX (JavaScript XML) is a syntax extension used with React to describe what the UI should look like. It resembles HTML, but JSX is written inside JavaScript and follows several JavaScript and React rules. The examples in this project demonstrate these patterns in `src/App.jsx`.

## Return One Parent Element

A component's JSX must have one root element. Use a semantic HTML element or a Fragment when you don't need an extra DOM element:

```jsx
return (
  <>
    <h1>Welcome</h1>
    <p>This content is grouped by a Fragment.</p>
  </>
);
```

Fragments can use the shorthand `<>...</>` or the named form `<Fragment>...</Fragment>`.

## Close Every Tag

JSX requires explicit closing tags, including for elements that are empty in HTML:

```jsx
<p>Some text</p>
<img src="/vite.svg" alt="Vite logo" />
<input type="text" />
```

## Use JavaScript Expressions in Curly Braces

Use `{}` to include a JavaScript expression in JSX. Expressions can read variables, calculate values, or call functions:

```jsx
const name = 'Ali';

<h2>Hello, {name}</h2>
<p>{2 + 3}</p>
```

Curly braces don't accept statements such as `if` or `for` directly. Use a conditional expression, render conditionally with `&&`, or decide what to return before the JSX.

## JSX Attributes

JSX attributes generally use camelCase. Some HTML attributes also use different names:

- Use `className` instead of `class`.
- Use `htmlFor` instead of `for` on a label.
- Use camelCase event props such as `onClick` and `onChange`.

Static string values use quotes, while JavaScript values use braces:

```jsx
<Header title="JSX Syntax Examples" />
<input value={name} onChange={handleChange} />
```

## Event Handlers

Pass a function to an event prop so React can call it when the event occurs:

```jsx
<button type="button" onClick={handleClick}>
  Click me
</button>
```

Use `onClick={handleClick}`, not `onClick={handleClick()}`, when you want the function to run after a click rather than immediately during rendering.

## Inline Styles

The `style` prop accepts a JavaScript object. CSS property names use camelCase, and values that need units are usually strings:

```jsx
<p
  style={{
    backgroundColor: 'yellow',
    fontSize: '20px',
    padding: '10px',
  }}
>
  Styled text
</p>
```

## Rendering Lists

Use JavaScript methods such as `map()` to turn an array into JSX elements. Give each element a stable, unique `key` so React can track it when the list changes:

```jsx
const items = ['Apple', 'Banana', 'Orange'];

<ul>
  {items.map((item) => (
    <li key={item}>{item}</li>
  ))}
</ul>
```

## Conditional Rendering

Use `&&` when a component should appear only when a condition is true, or use a ternary when choosing between two results:

```jsx
{isLoggedIn && <p>Welcome back!</p>}
{isLoggedIn ? <Dashboard /> : <Login />}
```

## Components in JSX

Custom component names start with an uppercase letter and are rendered as JSX elements. Lowercase tags such as `<main>` and `<p>` represent HTML elements:

```jsx
function Header({ title }) {
  return <h1>{title}</h1>;
}

<Header title="Dashboard" />
```

## Run the Project

```bash
npm install
npm run dev
```

For more information, see the [React documentation on writing markup with JSX](https://react.dev/learn/writing-markup-with-jsx).
