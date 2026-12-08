import { Navigate, Route, Routes } from "react-router";
import HomeLayout from "./Component/layout/HomeLayout";
import AuthLayout from "./Component/layout/AuthLayout";
import DashboardLayout from "./Component/layout/DashboardLayout";

import Home from "./Component/Home/Home";
import Shop from "./Component/pages/Shop";
import Categories from "./Component/pages/Categori";
import About from "./Component/pages/About";
import Contact from "./Component/pages/Contact";
import ProductDetails from "./Component/pages/ProductDetails";
import Cart from "./Component/pages/Cart";

import Login from "./Component/pages/auth/Login";
import Register from "./Component/pages/auth/Register";

import DashboardOverview from "./Component/pages/dashboard/DashboardOverview";
import DashboardProducts from "./Component/pages/dashboard/DashboardProducts";
import DashboardOrders from "./Component/pages/dashboard/DashboardOrders";
import DashboardWishlist from "./Component/pages/dashboard/DashboardWishlist";
import DashboardSettings from "./Component/pages/dashboard/DashboardSettings";

function App() {
  return (
    <Routes>
      {/* 1. Main Storefront Layout */}
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="products/:id" element={<ProductDetails />} />
        <Route path="categories" element={<Categories />} />
        <Route path="cart" element={<Cart />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      {/* 2. Auth Layout */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={<Navigate to="/auth/login" replace />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route path="/login" element={<Navigate to="/auth/login" replace />} />
      <Route
        path="/register"
        element={<Navigate to="/auth/register" replace />}
      />

      {/* 3. Dashboard Layout */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="products" element={<DashboardProducts />} />
        <Route path="orders" element={<DashboardOrders />} />
        <Route path="wishlist" element={<DashboardWishlist />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
