import { createContext, useContext, useState, useCallback } from "react";
import { products } from "../data/products";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([
    { id: 1, name: "Demo User", email: "demo@example.com", password: "demo123", address: "123, MG Road, Ghaziabad, UP" }
  ]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("all");
  const [toast, setToast] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const login = (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      showToast(`Welcome back, ${found.name}! 👋`);
      setCurrentPage("home");
      return true;
    }
    return false;
  };

  const signup = (name, email, password, address) => {
    if (users.find(u => u.email === email)) return false;
    const newUser = { id: Date.now(), name, email, password, address };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    showToast(`Account created! Welcome, ${name}! 🎉`);
    setCurrentPage("home");
    return true;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    setCurrentPage("home");
    showToast("Logged out successfully!");
  };

  const addToCart = (product, qty = 1) => {
    if (!user) { setCurrentPage("login"); return; }
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        showToast(`${product.name} quantity updated! 🛒`);
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      }
      showToast(`${product.name} added to cart! 🛒`);
      return [...prev, { ...product, qty }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i.id !== id));
    showToast("Item removed from cart");
  };

  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  const toggleWishlist = (product) => {
    if (!user) { setCurrentPage("login"); return; }
    setWishlist(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        showToast("Removed from wishlist");
        return prev.filter(i => i.id !== product.id);
      }
      showToast("Added to wishlist ❤️");
      return [...prev, product];
    });
  };

  const placeOrder = (paymentMethod, address) => {
    if (cart.length === 0) return false;
    const newOrder = {
      id: `ORD-${Date.now()}`,
      items: [...cart],
      total: cart.reduce((s, i) => s + i.price * i.qty, 0),
      date: new Date().toLocaleDateString("en-IN"),
      status: "Confirmed",
      paymentMethod,
      address,
      userId: user.id,
      refundStatus: null,
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    showToast(`Order ${newOrder.id} placed successfully! 🎉`);
    setCurrentPage("orders");
    return newOrder.id;
  };

  const requestRefund = (orderId, reason) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      return { ...o, status: "Refund Requested", refundStatus: { reason, requestedOn: new Date().toLocaleDateString("en-IN"), status: "Processing" } };
    }));
    showToast("Refund request submitted! We'll process it in 5-7 days. 💰");
  };

  const cancelOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: "Cancelled", refundStatus: { reason: "Customer cancelled", requestedOn: new Date().toLocaleDateString("en-IN"), status: "Approved" } } : o));
    showToast("Order cancelled & refund initiated!");
  };

  const doSearch = (query, category) => {
    setSearchQuery(query);
    setSearchCategory(category);
    setCurrentPage("search");
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <AppContext.Provider value={{
      currentPage, setCurrentPage,
      user, login, signup, logout,
      cart, addToCart, removeFromCart, updateQty, cartCount, cartTotal,
      orders, placeOrder, requestRefund, cancelOrder,
      selectedProduct, setSelectedProduct,
      searchQuery, searchCategory, doSearch,
      toast, showToast,
      wishlist, toggleWishlist,
      products,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
