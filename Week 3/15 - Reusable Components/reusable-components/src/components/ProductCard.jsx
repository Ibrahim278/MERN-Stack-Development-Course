import Button from './Button.jsx'

function ProductCard({ name, description, price, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-icon" aria-hidden="true">M</div>
      <div className="product-details">
        <h2>{name}</h2>
        <p>{description}</p>
        <strong>{price}</strong>
      </div>
      <Button onClick={onAdd}>Add to cart</Button>
    </article>
  )
}

export default ProductCard