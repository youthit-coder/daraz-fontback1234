import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/pages/Home";
import Cart from "./components/pages/Cart";
import AdminDashboard from "./components/AdminDashboard";

import "./App.css";
import "./index.css";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  return (
    <BrowserRouter>
      <Header cartCount={cart.length} setShowCart={setShowCart} />

      <Routes>
        {/* 🏠 Home Route */}
        <Route
          path="/"
          element={
            showCart ? (
              <Cart cart={cart} />
            ) : (
              <Home cart={cart} setCart={setCart} />
            )
          }
        />

        {/* 🛠 Admin Dashboard Route */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
