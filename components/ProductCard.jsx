export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image" style={{ background: product.color }}>
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.name} />
        ) : (
          <span className="product-emoji">{product.emoji}</span>
        )}
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">Rs. {product.price.toLocaleString()}</p>
        <button className="btn-cart">Add to Cart</button>
      </div>
    </div>
  );
}