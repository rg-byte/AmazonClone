import { useState, useEffect } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import SearchPage from "./pages/SearchPage";
import ProductModal from "./components/ProductModal";
import CheckoutPage from "./pages/CheckoutPage";
import Toast from "./components/Toast";

function AppContent() {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <HomePage />;
      case "login": return <LoginPage />;
      case "signup": return <SignupPage />;
      case "cart": return <CartPage />;
      case "orders": return <OrdersPage />;
      case "search": return <SearchPage />;
      case "checkout": return <CheckoutPage />;
      default: return <HomePage />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f2f2", fontFamily: "'Amazon Ember', Arial, sans-serif" }}>
      <Navbar />
      {renderPage()}
      <ProductModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
