# React Forms

This lecture introduces form handling in React: reading user input, keeping form values in state, and responding to submissions.

## Controlled Inputs

A controlled input gets its current value from React state. Its `onChange` handler updates that state as the user types, keeping the UI and application data in sync.

```jsx
const [name, setName] = useState('');

<label>
  Name
  <input
    value={name}
    onChange={(event) => setName(event.target.value)}
  />
</label>
```

For a text input, use `value` to provide the state value and `onChange` to update it. Without updating state in `onChange`, a controlled input cannot be edited by the user.

## Inline Event Handlers

An inline event handler is a function written directly in a JSX event prop. It is useful for short, local logic, such as updating one field:

```jsx
<input
  value={email}
  onChange={(event) => setEmail(event.target.value)}
/>
```

React invokes this function when the input changes and passes it the event object. The arrow function lets you access the event and run the update at event time. For longer or reused logic, define a named handler and pass its reference instead, such as `onChange={handleChange}`.

## Handling Form Submission

Use the form's `onSubmit` handler to respond to submissions. Call `event.preventDefault()` to stop the browser's default page reload, then validate or process the state values.

```jsx
function handleSubmit(event) {
  event.preventDefault();
  console.log(name);
}

<form onSubmit={handleSubmit}>
  <label>
    Name
    <input
      value={name}
      onChange={(event) => setName(event.target.value)}
    />
  </label>
  <button type="submit">Submit</button>
</form>
```

Use a submit button (`type="submit"`) to submit a form. For buttons that perform other actions inside the form, set `type="button"` so they do not submit it accidentally.

## Managing Multiple Fields with One Handler

Store related values in one state object and give each input a `name` matching its property. A shared `onChange` handler can read the changed input's `name` and `value`, then update only that property. Spreading the current state preserves the other field values.

```jsx
const [form, setForm] = useState({
  email: '',
  password: '',
});

function handleChange(event) {
  const { name, value } = event.target;
  setForm((currentForm) => ({
    ...currentForm,
    [name]: value,
  }));
}
```

Pass the same handler reference to each input. Since the email input has `name="email"` and the password input has `name="password"`, the handler updates the matching state value:

```jsx
<input
  name="email"
  type="email"
  value={form.email}
  onChange={handleChange}
/>
<input
  name="password"
  type="password"
  value={form.password}
  onChange={handleChange}
/>
```

For checkboxes, use `checked` and read `event.target.checked` instead of `value`:

```jsx
function handleChange(event) {
  const { name, value, type, checked } = event.target;
  setForm((currentForm) => ({
    ...currentForm,
    [name]: type === 'checkbox' ? checked : value,
  }));
}
```

## Other Form Elements

- **Textarea:** In React, set its content using `value` and update it with `onChange`.
- **Select:** Set the selected option with `value` on the `<select>` and update it with `onChange`.
- **Checkbox:** Use `checked` and read `event.target.checked`.
- **Radio buttons:** Use `checked` to control each option and compare the selected value.

These elements can be controlled with state just like text inputs.

## Validation and Accessibility

Use native HTML validation attributes such as `required`, `minLength`, `maxLength`, and `type="email"` where appropriate. You can also validate values in React during changes or submission. Associate each input with a descriptive `<label>`; this improves accessibility and makes the label clickable.

## Run the Project

```bash
npm install
npm run dev
```

For more details, see the [React documentation on form inputs](https://react.dev/reference/react-dom/components/input).
