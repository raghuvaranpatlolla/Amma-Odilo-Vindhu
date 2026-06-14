import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";
import Cart from "./components/Cart";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { getAllMenuItems } from "./data/menuData";

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", !isDark);
  }, [isDark]);

  const addToCart = (item) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (currentItem) => currentItem.id === item.id
      );

      if (existingItem) {
        return currentItems.map((currentItem) =>
          currentItem.id === item.id
            ? { ...currentItem, quantity: currentItem.quantity + 1 }
            : currentItem
        );
      }

      return [...currentItems, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== itemId)
    );
  };

  const updateQuantity = (itemId, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, quantity: nextQuantity } : item
      )
    );
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const getItemQuantity = (itemId) =>
    cartItems.find((item) => item.id === itemId)?.quantity ?? 0;

  const featuredItems = useMemo(() => getAllMenuItems().slice(0, 3), []);

  return (
    <div className={`app-shell ${isDark ? "theme-dark" : "theme-light"}`}>
      <Navbar
        isDark={isDark}
        cartCount={cartCount}
        onToggleTheme={() => setIsDark((current) => !current)}
        onToggleCart={() => setIsCartOpen((current) => !current)}
      />
      <Hero featuredItems={featuredItems} onAddToCart={addToCart} />
      <MenuSection
        onAddToCart={addToCart}
        onUpdateQuantity={updateQuantity}
        getItemQuantity={getItemQuantity}
      />
      <Reviews />
      <Contact />
      <Footer />
      {cartCount > 0 ? (
        <button
          type="button"
          className="mobile-cart-bar"
          onClick={() => setIsCartOpen(true)}
        >
          <span>{cartCount} items added</span>
          <strong>View Cart  Rs.{cartTotal}</strong>
        </button>
      ) : null}
      <Cart
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />
    </div>
  );
}
