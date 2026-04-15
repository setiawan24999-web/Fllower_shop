import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/oaut/login_dasbooard";
import Register from "./pages/oaut/register_dasboard";
import Home from "./pages/Beranda/user_dasboard";
import Navbar from "./components/Navbar";
import SellerDashboard from "./pages/Seller/seller_dasboard";
import ProductDetail from "./pages/detail/detail_product";
import CartPage from "./pages/cart/cart_dasboard";
function App() {
  const [search, setSearch] = useState("");

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  const isAuthenticated = !!token;

  useEffect(() => {
    const syncAuth = () => {
      setToken(localStorage.getItem("token"));
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("storage", syncAuth);

    const interval = setInterval(syncAuth, 500);

    return () => {
      window.removeEventListener("storage", syncAuth);
      clearInterval(interval);
    };
  }, []);

  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={!isAuthenticated ? <Register /> : <Navigate to="/" />}
        />

        {/* HOME */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <>
                <Navbar onSearch={setSearch} />
                <Home search={search} />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* PRODUCT DETAIL */}
        <Route
          path="/product/:id"
          element={
            isAuthenticated ? (
              <>
                <Navbar onSearch={setSearch} />
                <ProductDetail />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* CART */}
        <Route
          path="/cart"
          element={
            isAuthenticated ? (
              <>
                <Navbar onSearch={setSearch} />
                <CartPage />
              </>
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* SELLER */}
        <Route
          path="/seller/dashboard"
          element={
            isAuthenticated && role === "seller" ? (
              <>
                <Navbar onSearch={setSearch} />
                <SellerDashboard />
              </>
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </Router>
  );
}

export default App;