
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <Link
        to={`/products/${product.id}`}
        className="product-card-link"
      >

        <div className="product-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        <div className="product-info">

          <h3>{product.name}</h3>

          <p className="product-category">
            {product.category}
          </p>

          <div className="product-rating">
            ⭐ {product.rating}
          </div>

          <h2>
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <span className="view-product">
            View Product →
          </span>

        </div>

      </Link>

    </div>
  );
}

export default ProductCard;
