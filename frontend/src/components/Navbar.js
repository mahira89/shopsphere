import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🛍️ ShopSphere</Link>
      <div className="navbar-nav">
        <Link to="/" className="nav-link">Products</Link>
        {user ? (
          <>
            <Link to="/cart" className="nav-link cart-link">
              Cart 🛒
              {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
            </Link>
            <Link to="/orders" className="nav-link">My Orders</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="nav-link">Admin</Link>
            )}
            <span className="nav-link">👋 {user.name}</span>
            <button onClick={handleLogout} className="nav-link logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="nav-link">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
