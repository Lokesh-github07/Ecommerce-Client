
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";
import ProductGrid from "../components/ProductGrid";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  // Find selected product
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Handle invalid product
  if (!product) {
    return (
      <div style={{
        textAlign: "center",
        padding: "80px 20px"
      }}>
        <h1>Product Not Found</h1>
        <Link to="/products">Browse Products</Link>
      </div>
    );
  }

  // Find products from the same category
  const relatedProducts = products.filter(
    (item) =>
      item.category === product.category &&
      item.id !== product.id
  );

  // Add to cart
  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1
    });

    alert("Product added to cart!");
  };

  return (
    <section style={{
      width: "90%",
      maxWidth: "1200px",
      margin: "40px auto"
    }}>

      {/* Breadcrumb */}
      <div style={{
        marginBottom: "25px",
        color: "#666"
      }}>
        <Link to="/products">Products</Link>
        {" / "}
        <Link to={`/category/${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        {" / "}
        {product.name}
      </div>

      {/* Main Product Details */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "45px",
        background: "#fff",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.07)",
        alignItems: "center"
      }}>

        {/* Product Image */}
        <div style={{
          background: "#f7f7f7",
          borderRadius: "12px",
          padding: "20px"
        }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              height: "400px",
              objectFit: "contain"
            }}
          />
        </div>

        {/* Product Information */}
        <div>

          <span style={{
            background: "#e8f2ff",
            color: "#007bff",
            padding: "8px 15px",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "bold"
          }}>
            {product.category}
          </span>

          <h1 style={{
            fontSize: "32px",
            margin: "25px 0 15px",
            color: "#222"
          }}>
            {product.name}
          </h1>

          <p style={{
            color: "#777",
            marginBottom: "15px"
          }}>
            Product ID: {product.id}
          </p>

          <p style={{
            fontSize: "18px",
            marginBottom: "20px"
          }}>
            ⭐ {product.rating} / 5
          </p>

          <h2 style={{
            fontSize: "30px",
            color: "#222",
            marginBottom: "20px"
          }}>
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <p style={{
            color: "#666",
            lineHeight: "1.7",
            marginBottom: "25px"
          }}>
            Explore the quality and features of our {product.name}.
            A great choice from our {product.category} collection.
          </p>

          <button
            onClick={handleAddToCart}
            style={{
              background: "#007bff",
              color: "#fff",
              border: "none",
              padding: "15px 30px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
              width: "100%",
              maxWidth: "250px"
            }}
          >
            Add to Cart
          </button>

          <div style={{
            marginTop: "25px",
            color: "#555",
            lineHeight: "2"
          }}>
            <p>✓ Quality Products</p>
            <p>✓ Secure Shopping</p>
            <p>✓ Easy Ordering</p>
          </div>

        </div>
      </div>

      {/* Related Products */}
      <div style={{ marginTop: "60px" }}>

        <h2 style={{
          fontSize: "28px",
          marginBottom: "10px"
        }}>
          More from {product.category}
        </h2>

        <p style={{
          color: "#777",
          marginBottom: "30px"
        }}>
          Explore other products in the same category.
        </p>

        {relatedProducts.length > 0 ? (
          <ProductGrid products={relatedProducts} />
        ) : (
          <p>No related products available.</p>
        )}

      </div>

      {/* Back to Products */}
      <div style={{
        textAlign: "center",
        margin: "50px 0"
      }}>
        <Link
          to="/products"
          style={{
            background: "#007bff",
            color: "white",
            padding: "13px 25px",
            borderRadius: "7px",
            display: "inline-block"
          }}
        >
          ← Continue Shopping
        </Link>
      </div>

    </section>
  );
}

export default ProductDetails;
