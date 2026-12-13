
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthRedirect from "./components/AuthRedirect";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import NotFound from "./pages/NotFound";

import "./index.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main className="main-content">

        <Routes>

          {/* Guest Only Routes */}
          <Route element={<AuthRedirect />}>
            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />
          </Route>


          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>

            {/* Home */}
            <Route
              path="/"
              element={<Home />}
            />


            {/* All Products */}
            <Route
              path="/products"
              element={<Products />}
            />


            {/* Category Products */}
            <Route
              path="/category/:category"
              element={<Products />}
            />


            {/* Product Details */}
            <Route
              path="/products/:id"
              element={<ProductDetails />}
            />


            {/* Cart */}
            <Route
              path="/cart"
              element={<Cart />}
            />


            {/* Checkout */}
            <Route
              path="/checkout"
              element={<Checkout />}
            />


            {/* User Profile */}
            <Route
              path="/profile"
              element={<Profile />}
            />


            {/* Orders */}
            <Route
              path="/orders"
              element={<Orders />}
            />

          </Route>


          {/* 404 Page */}
          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </main>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
