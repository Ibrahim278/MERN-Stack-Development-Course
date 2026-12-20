# Reusable React Components

Reusable components are small, focused UI building blocks that can be rendered
multiple times with different data. This lesson shows how props, composition,
and defaults turn components into a flexible component library.

## Why reusable components?

- **Avoid duplication:** Write the UI and behavior once.
- **Keep code organized:** Separate responsibilities into files.
- **Improve consistency:** The same button or card behaves the same everywhere.
- **Make testing easier:** Test a component independently from the page.
- **Support change:** Update one component instead of many copies.

## Props

Props are inputs passed from a parent component to a child component.

```jsx
function Button({ children, variant = 'primary', onClick }) {
  return (
    <button
      type="button"
      className={`button button-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
```

Call the component with different prop values:

```jsx
<Button>Save</Button>
<Button variant="secondary" onClick={resetForm}>
  Reset
</Button>
```

Default values keep a component easy to use while allowing customization.

## Props patterns

A props pattern is a repeatable way to accept, transform, or forward component
inputs. Common patterns include default props, object spreading, callback
props, named slots, and render props.

### Destructuring with default values

Destructure props and provide defaults for options that should usually have the
same behavior.

```jsx
function Button({
  children,
  type = 'button',
  variant = 'primary',
  onClick,
}) {
  // Component implementation
}
```

This makes `<Button>Save</Button>` possible without requiring every prop to be
provided.

### Forwarding native props

Use the rest syntax for props that should reach a native element. In this
lesson, `disabled` and `aria-label` are forwarded to the underlying button:

```jsx
function Button({ children, variant = 'primary', onClick, ...restProps }) {
  return (
    <button
      type="button"
      className={`button button-${variant}`}
      onClick={onClick}
      {...restProps}
    >
      {children}
    </button>
  )
}
```

Forwarding props makes a wrapper remain flexible while keeping its required
options explicit.

### Object prop spreading

When an object already contains matching prop names, spread it onto the
component:

```jsx
const product = {
  name: 'React Notes',
  description: 'Reusable component patterns.',
  price: '$18',
}

<ProductCard
  {...product}
  onAdd={handleAdd}
/>
```

Spreading is concise, but avoid passing unrelated object properties to a
component unless it is intentionally designed to forward them.

### Callback props

Callback props let a child notify or request an action from a parent:

```jsx
function ProductCard({ name, price, onAdd }) {
  return (
    <article>
      <strong>{price}</strong>
      <button type="button" onClick={onAdd}>
        Add {name} to cart
      </button>
    </article>
  )
}

<ProductCard
  name="React Notes"
  price="$18"
  onAdd={() => setCartCount((count) => count + 1)}
/>
```

Use a verb for callback names, such as `onAdd`, `onSubmit`, or `onSelect`.

### Named slots

Named props can provide different areas of a component. `Card` uses `title`,
`children`, and `footer` for its named areas:

```jsx
<Card
  title="Component example"
  footer={<Button variant="secondary">Reset</Button>}
>
  <p>The main card content.</p>
</Card>
```

### Render props

A render prop receives data and returns JSX. `DataList` uses this pattern to
delegate item markup to its caller:

```jsx
function DataList({ items, renderItem, emptyMessage = 'No items found.' }) {
  if (items.length === 0) {
    return <p>{emptyMessage}</p>
  }

  return (
    <div>
      {items.map((item, index) => (
        <div key={item.id ?? index}>
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  )
}
```

```jsx
<DataList
  items={products}
  renderItem={(product) => (
    <ProductCard {...product} onAdd={handleAdd} />
  )}
/>
```

## Children and composition

The `children` prop represents content placed between a component's opening
and closing tags.

```jsx
function Card({ title, children, footer }) {
  return (
    <article className="card">
      {title && <h2>{title}</h2>}
      <div className="card-content">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </article>
  )
}
```

```jsx
<Card title="Profile" footer={<Button>Save</Button>}>
  <p>Card content can contain text or other components.</p>
</Card>
```

Composition lets one component combine smaller components instead of copying
their markup.

## Building a specialized component

`ProductCard` combines a reusable `Button` with product-specific props:

```jsx
import Button from './Button.jsx'

function ProductCard({ name, description, price, onAdd }) {
  return (
    <article className="product-card">
      <h2>{name}</h2>
      <p>{description}</p>
      <strong>{price}</strong>
      <Button onClick={onAdd}>Add to cart</Button>
    </article>
  )
}

export default ProductCard
```

Use the specialized component in a list:

```jsx
<ProductCard
  name="React Notes"
  description="Reusable component patterns."
  price="$18"
  onAdd={() => setCartCount((count) => count + 1)}
/>
```

## Component design guidelines

1. Give each component one clear responsibility.
2. Pass data in through props and keep internal state local.
3. Prefer composition over deeply nested conditional markup.
4. Use meaningful prop names.
5. Use default props or default parameter values for optional behavior.
6. Render a list with a stable `key` prop.

## Project files

- `src/components/Button.jsx` - reusable button variants
- `src/components/Card.jsx` - reusable layout with `children` and `footer`
- `src/components/ProductCard.jsx` - product-specific composition
- `src/components/DataList.jsx` - render-prop pattern for lists
- `src/App.jsx` - demonstrates reuse and state updates
- `src/App.css` - styles for the reusable component examples

## Run the project

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run build
npm run lint
```
