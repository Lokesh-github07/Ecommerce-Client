
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isLoggedIn, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="nav-container">

        <Link to={isLoggedIn ? "/" : "/login"} className="logo">
          ShopEase
        </Link>

        {!loading && isLoggedIn && (
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/profile">Profile</Link>
          </div>
        )}

        <div className="nav-auth">
          {!loading && (
            isLoggedIn ? (
              <>
                <span className="welcome-user">
                  Welcome, {user?.name || "User"}
                </span>

                <button
                  onClick={handleLogout}
                  className="logout-btn"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="login-btn">
                  Login
                </Link>

                <Link to="/register" className="register-btn">
                  Register
                </Link>
              </>
            )
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
