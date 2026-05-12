import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import api from "./api/client";
import Navbar from "./components/Navbar";
import ProductModal from "./components/ProductModal";
import { AdminRoute, PrivateRoute } from "./components/RouteGuards";
import { useCart } from "./context/CartContext";
import { useAuth } from "./context/AuthContext";
import HomePage from "./pages/customer/HomePage";
import MenuPage from "./pages/customer/MenuPage";
import CartPage from "./pages/customer/CartPage";
import CheckoutPage from "./pages/customer/CheckoutPage";
import OrderConfirmationPage from "./pages/customer/OrderConfirmationPage";
import ProfilePage from "./pages/customer/ProfilePage";
import AdminPage from "./pages/admin/AdminPage";
import AuthPage from "./pages/auth/AuthPage";

function App() {
  const [products, setProducts] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { items, totals, updateQty, removeItem, clearCart } = useCart();
  const { user, login, orders: myOrders } = useAuth();
  const nav = useNavigate();

  const loadMenu = async () => {
    const [p, f, c] = await Promise.all([api.get("/products"), api.get("/products/featured"), api.get("/products/categories")]);
    setProducts(p.data);
    setFeatured(f.data);
    setCategories(c.data);
  };

  useEffect(() => {
    document.documentElement.dir = localStorage.getItem("ef_lang") === "ar" ? "rtl" : "ltr";
    loadMenu();
  }, []);

  return (
    <div className="min-h-screen bg-[#fff8f6] text-[#1a1a1a]">
      <Navbar />
      <main className="max-w-6xl mx-auto p-4 md:p-6">
        <Routes>
          <Route path="/" element={<HomePage featured={featured} onOpenProduct={setSelectedProduct} />} />
          <Route path="/menu" element={<MenuPage products={products} categories={categories} onOpenProduct={setSelectedProduct} />} />
          <Route path="/cart" element={<CartPage items={items} totals={totals} updateQty={updateQty} removeItem={removeItem} />} />
          <Route path="/checkout" element={<PrivateRoute><CheckoutPage items={items} clearCart={clearCart} onOrderPlaced={(id) => nav(`/order-confirmation/${id}`)} /></PrivateRoute>} />
          <Route path="/order-confirmation/:id" element={<PrivateRoute><OrderConfirmationPage /></PrivateRoute>} />
          <Route path="/login" element={<AuthPage mode="login" onAuthenticated={(data) => { login(data); nav("/"); }} />} />
          <Route path="/register" element={<AuthPage mode="register" onAuthenticated={(data) => { login(data); nav("/"); }} />} />
          <Route path="/profile" element={<PrivateRoute><ProfilePage orders={myOrders} /></PrivateRoute>} />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminRoute user={user}>
                  <AdminPage
                    orders={orders}
                    setOrders={setOrders}
                    stats={stats}
                    setStats={setStats}
                    products={products}
                    categories={categories}
                    loadMenu={loadMenu}
                  />
                </AdminRoute>
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
      <footer className="border-t border-[#f0d9d4] mt-10">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-[#666666] flex items-center justify-between">
          <span className="font-semibold text-[#b71c1c]">Savora</span>
          <span>Fresh meals delivered fast.</span>
        </div>
      </footer>
      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  );
}

export default App;
