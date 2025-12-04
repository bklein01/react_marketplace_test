import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup'; // Import Signup component
import ProductList from './pages/ProductList';
import ProductDetails from './pages/ProductDetails';
import ShoppingCart from './pages/ShoppingCart';
import ProtectedRoute from './components/ProtectedRoute';
import UserProfile from './pages/UserProfile';
import OrderHistory from './pages/OrderHistory';
import './App.css';

function App() {
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    // Force a re-render or navigate to login
    window.location.href = '/login';
  };

  return (
    <Router>
      <div>
        <nav className="navbar">
          <ul className="nav-list">
            <li>
              <Link to="/">Products</Link>
            </li>
            <li>
              <Link to="/cart">Shopping Cart</Link>
            </li>
            {token ? (
                <>
                    <li>
                        <Link to="/profile">Profile</Link>
                    </li>
                    <li>
                        <Link to="/orders">Orders</Link>
                    </li>
                    <li>
                        <button onClick={handleLogout}>Logout</button>
                    </li>
                </>
            ) : (
                <>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/signup">Sign Up</Link>
                    </li>
                </>
            )}
          </ul>
        </nav>

        <Routes>
          <Route path="/login" element={token ? <Navigate to="/" /> : <Login />} />
          <Route path="/signup" element={token ? <Navigate to="/" /> : <Signup />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<ShoppingCart />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/orders" element={<OrderHistory />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
