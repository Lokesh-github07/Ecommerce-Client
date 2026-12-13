
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    const product = {
      id: id,
      name: "Product Name",
      price: 1999,
      quantity: 1,
      image: "",
    };

    addToCart(product);
    alert("Product added to cart!");
  };

  return (
    <div>
      <h1>Product Details</h1>

      <p>Product ID: {id}</p>

      <h2>Product Name</h2>
      <p>Product description will appear here.</p>

      <h3>₹1,999</h3>

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;
