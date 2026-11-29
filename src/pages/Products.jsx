
import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";

function Products() {

  const [search, setSearch] = useState("");

  const { category } = useParams();

  const products = [
      // ==================== ELECTRONICS ====================

  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 1999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 2999,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
  },
  {
    id: 6,
    name: "C-type Charger",
    category: "Electronics",
    price: 1525,
    rating: 5,
    image: "https://images.unsplash.com/photo-1727885796960-70a0adfe40ef?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 1799,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop"
  },
  {
    id: 8,
    name: "Gaming Keyboard",
    category: "Electronics",
    price: 2499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=300&fit=crop"
  },
  {
    id: 9,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 899,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop"
  },
  {
    id: 10,
    name: "Power Bank",
    category: "Electronics",
    price: 1299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1609592806596-b43bada2f3c5?w=300&h=300&fit=crop"
  },
  {
    id: 11,
    name: "Laptop Stand",
    category: "Electronics",
    price: 999,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop"
  },
  {
    id: 12,
    name: "Gaming Headset",
    category: "Electronics",
    price: 2199,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=300&h=300&fit=crop"
  },
  {
    id: 13,
    name: "Smartphone",
    category: "Electronics",
    price: 15999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop"
  },
  {
    id: 14,
    name: "Tablet",
    category: "Electronics",
    price: 12999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop"
  },
  {
    id: 15,
    name: "Webcam",
    category: "Electronics",
    price: 1899,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=300&h=300&fit=crop"
  },
  {
    id: 16,
    name: "USB Hub",
    category: "Electronics",
    price: 799,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=300&h=300&fit=crop"
  },
  {
    id: 27,
    name: "Bluetooth Earbuds",
    category: "Electronics",
    price: 1599,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=300&h=300&fit=crop"
  },
  {
    id: 28,
    name: "Gaming Monitor",
    category: "Electronics",
    price: 12999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=300&fit=crop"
  },
  {
    id: 29,
    name: "External SSD",
    category: "Electronics",
    price: 4999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&h=300&fit=crop"
  },
  {
    id: 30,
    name: "Digital Camera",
    category: "Electronics",
    price: 24999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop"
  },
  {
    id: 31,
    name: "Smart TV",
    category: "Electronics",
    price: 28999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop"
  },
  {
    id: 32,
    name: "Wireless Router",
    category: "Electronics",
    price: 1899,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?w=300&h=300&fit=crop"
  },
  {
    id: 33,
    name: "Portable Projector",
    category: "Electronics",
    price: 8999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=300&h=300&fit=crop"
  },
  {
    id: 34,
    name: "Smart Doorbell",
    category: "Electronics",
    price: 3499,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?w=300&h=300&fit=crop"
  },
  {
    id: 35,
    name: "Microphone",
    category: "Electronics",
    price: 2299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=300&fit=crop"
  },
  {
    id: 36,
    name: "Action Camera",
    category: "Electronics",
    price: 7999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1519183071298-a2962be90b8e?w=300&h=300&fit=crop"
  },

  // ==================== SHOES ====================

  {
    id: 3,
    name: "Running Shoes",
    category: "Shoes",
    price: 2499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
  },
  {
    id: 37,
    name: "Casual Sneakers",
    category: "Shoes",
    price: 1999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300&h=300&fit=crop"
  },
  {
    id: 38,
    name: "Leather Formal Shoes",
    category: "Shoes",
    price: 2999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300&h=300&fit=crop"
  },
  {
    id: 39,
    name: "Basketball Shoes",
    category: "Shoes",
    price: 3499,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=300&h=300&fit=crop"
  },
  {
    id: 40,
    name: "Hiking Boots",
    category: "Shoes",
    price: 3999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
  },
  {
    id: 41,
    name: "White Canvas Shoes",
    category: "Shoes",
    price: 1299,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=300&h=300&fit=crop"
  },
  {
    id: 42,
    name: "Sports Training Shoes",
    category: "Shoes",
    price: 2499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=300&h=300&fit=crop"
  },
  {
    id: 43,
    name: "Leather Loafers",
    category: "Shoes",
    price: 2799,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=300&h=300&fit=crop"
  },
  {
    id: 44,
    name: "Running Sneakers",
    category: "Shoes",
    price: 2199,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
  },
  {
    id: 45,
    name: "Beach Sandals",
    category: "Shoes",
    price: 799,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=300&h=300&fit=crop"
  },
  {
    id: 46,
    name: "Classic Ankle Boots",
    category: "Shoes",
    price: 3299,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=300&h=300&fit=crop"
  },

  // ==================== FASHION ====================

  {
    id: 4,
    name: "Backpack",
    category: "Fashion",
    price: 1499,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop"
  },
  {
    id: 47,
    name: "Cotton T-Shirt",
    category: "Fashion",
    price: 599,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop"
  },
  {
    id: 48,
    name: "Denim Jeans",
    category: "Fashion",
    price: 1499,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop"
  },
  {
    id: 49,
    name: "Leather Jacket",
    category: "Fashion",
    price: 3999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=300&fit=crop"
  },
  {
    id: 50,
    name: "Casual Hoodie",
    category: "Fashion",
    price: 1299,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300&h=300&fit=crop"
  },
  {
    id: 51,
    name: "Men's Casual Shirt",
    category: "Fashion",
    price: 999,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=300&h=300&fit=crop"
  },
  {
    id: 52,
    name: "Women's Handbag",
    category: "Fashion",
    price: 1899,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop"
  },
  {
    id: 53,
    name: "Sunglasses",
    category: "Fashion",
    price: 799,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=300&fit=crop"
  },
  {
    id: 54,
    name: "Leather Wallet",
    category: "Fashion",
    price: 699,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=300&h=300&fit=crop"
  },
  {
    id: 55,
    name: "Baseball Cap",
    category: "Fashion",
    price: 399,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&h=300&fit=crop"
  },
  {
    id: 56,
    name: "Wrist Watch",
    category: "Fashion",
    price: 2499,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop"
  },

  // ==================== GYM EQUIPMENTS ====================

  {
    id: 5,
    name: "Dumbell",
    category: "Gym equipments",
    price: 1500,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&h=300&fit=crop"
  },
  {
    id: 57,
    name: "Adjustable Dumbbells",
    category: "Gym equipments",
    price: 2999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop"
  },
  {
    id: 58,
    name: "Yoga Mat",
    category: "Gym equipments",
    price: 899,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1603988363607-e1e4a66962c2?w=300&h=300&fit=crop"
  },
  {
    id: 59,
    name: "Kettlebell",
    category: "Gym equipments",
    price: 1499,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&h=300&fit=crop"
  },
  {
    id: 60,
    name: "Resistance Bands Set",
    category: "Gym equipments",
    price: 499,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=300&h=300&fit=crop"
  },
  {
    id: 61,
    name: "Skipping Rope",
    category: "Gym equipments",
    price: 299,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=300&h=300&fit=crop"
  },
  {
    id: 62,
    name: "Weightlifting Gloves",
    category: "Gym equipments",
    price: 599,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=300&h=300&fit=crop"
  },
  {
    id: 63,
    name: "Ab Roller Wheel",
    category: "Gym equipments",
    price: 399,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07b?w=300&h=300&fit=crop"
  },
  {
    id: 64,
    name: "Foam Roller",
    category: "Gym equipments",
    price: 699,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=300&h=300&fit=crop"
  },
  {
    id: 65,
    name: "Push Up Bars",
    category: "Gym equipments",
    price: 549,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=300&h=300&fit=crop"
  },
  {
    id: 66,
    name: "Weight Bench",
    category: "Gym equipments",
    price: 5999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&h=300&fit=crop"
  },

  // ==================== HOME ====================

  {
    id: 17,
    name: "Smart LED Bulb",
    category: "Home",
    price: 499,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop"
  },
  {
    id: 18,
    name: "Table Lamp",
    category: "Home",
    price: 899,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop"
  },
  {
    id: 19,
    name: "Wall Clock",
    category: "Home",
    price: 699,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=300&h=300&fit=crop"
  },
  {
    id: 20,
    name: "Decorative Vase",
    category: "Home",
    price: 599,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=300&h=300&fit=crop"
  },
  {
    id: 21,
    name: "Throw Pillow",
    category: "Home",
    price: 399,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=300&h=300&fit=crop"
  },
  {
    id: 22,
    name: "Bedsheet Set",
    category: "Home",
    price: 1299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=300&fit=crop"
  },
  {
    id: 23,
    name: "Coffee Table",
    category: "Home",
    price: 4999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=300&h=300&fit=crop"
  },
  {
    id: 24,
    name: "Storage Basket",
    category: "Home",
    price: 549,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=300&h=300&fit=crop"
  },
  {
    id: 25,
    name: "Kitchen Organizer",
    category: "Home",
    price: 799,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=300&h=300&fit=crop"
  },
  {
    id: 26,
    name: "Floor Rug",
    category: "Home",
    price: 1999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=300&h=300&fit=crop"
  },
  {
    id: 67,
    name: "Modern Sofa",
    category: "Home",
    price: 24999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&h=300&fit=crop"
  },
  {
    id: 68,
    name: "Dining Table",
    category: "Home",
    price: 12999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=300&h=300&fit=crop"
  },
  {
    id: 69,
    name: "Office Chair",
    category: "Home",
    price: 5999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1598300053653-5b7f4a8e8e7c?w=300&h=300&fit=crop"
  },
  {
    id: 70,
    name: "Bookshelf",
    category: "Home",
    price: 3999,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=300&h=300&fit=crop"
  },
  {
    id: 71,
    name: "Wall Mirror",
    category: "Home",
    price: 1499,
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=300&h=300&fit=crop"
  },
  {
    id: 72,
    name: "Decorative Curtains",
    category: "Home",
    price: 1199,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=300&h=300&fit=crop"
  },
  {
    id: 73,
    name: "Kitchen Storage Rack",
    category: "Home",
    price: 999,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=300&h=300&fit=crop"
  },
  {
    id: 74,
    name: "Ceramic Dinner Set",
    category: "Home",
    price: 1799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=300&h=300&fit=crop"
  },
  {
    id: 75,
    name: "Bedside Table",
    category: "Home",
    price: 2499,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=300&fit=crop"
  },
  {
    id: 76,
    name: "Modern Floor Lamp",
    category: "Home",
    price: 1899,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop"
  }
  ];

  // Filter by category
  const categoryProducts = category
    ? products.filter(
        (product) =>
          product.category.toLowerCase() === category.toLowerCase()
      )
    : products;

  // Filter by search
  const filteredProducts = categoryProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const pageTitle = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : "All Products";

  return (

    <section className="section">

      <div className="products-header">

        <div>
          <h1>{pageTitle}</h1>

          <p>
            {filteredProducts.length} products found
          </p>
        </div>

        {category && (
          <Link to="/products" className="back-home">
            View All Products →
          </Link>
        )}

      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {filteredProducts.length > 0 ? (

        <ProductGrid
          products={filteredProducts}
        />

      ) : (

        <div className="no-products">
          <h2>No Products Found</h2>
          <p>
            Try another search or explore other categories.
          </p>

          <Link to="/products">
            Browse All Products
          </Link>
        </div>

      )}

    </section>

  );
}

export default Products;
