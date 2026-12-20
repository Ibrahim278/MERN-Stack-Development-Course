import { useState } from 'react'
import './App.css'
import Button from './components/Button.jsx'
import Card from './components/Card.jsx'
import DataList from './components/DataList.jsx'
import ProductCard from './components/ProductCard.jsx'

function App() {
  const [cartCount, setCartCount] = useState(0)

  const products = [
    {
      id: 1,
      name: 'React Notes',
      description: 'A focused guide to reusable component patterns.',
      price: '$18',
    },
    {
      id: 2,
      name: 'UI Toolkit',
      description: 'Buttons, cards, and layouts for React projects.',
      price: '$24',
    },
  ]

  return (
    <main className="lesson">
      <header className="lesson-header">
        <div>
          <p className="eyebrow">Reusable Components</p>
          <h1>Build once, use everywhere</h1>
        </div>
        <span className="cart-count">Cart: {cartCount}</span>
      </header>

      <Card
        title="Component example"
        footer={
          <Button
            variant="secondary"
            onClick={() => setCartCount(0)}
            disabled={cartCount === 0}
            aria-label="Reset cart count"
          >
            Reset cart
          </Button>
        }
      >
        <p>
          <code>Card</code>, <code>Button</code>, and{' '}
          <code>ProductCard</code> receive props and keep their own UI separate.
        </p>
      </Card>

      <Card title="Props patterns">
        <p>
          Object spreading, callback props, native prop forwarding, and render
          props are used in this product list.
        </p>
      </Card>

      <section aria-label="Products">
        <DataList
          items={products}
          emptyMessage="There are no products to display."
          renderItem={(product) => (
            <ProductCard
              {...product}
              onAdd={() => setCartCount((count) => count + 1)}
            />
          )}
        />
      </section>
    </main>
  )
}

export default App
