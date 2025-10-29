import React, { useState, useEffect } from 'react';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';
import CheckoutForm from './components/CheckoutForm.jsx'; // This component is not used in the provided code.
import ReceiptModal from './components/ReceiptModal.jsx';
import {
  fetchCart,
  addToCart,
  removeFromCart,
  updateCartItemQuantity, // <-- Includes update function
  checkout,
} from './api';
import './App.css';

function App() {
  const [cart, setCart] = useState({ items: [], total: 0 });

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const getCart = async () => {
    const cartData = await fetchCart();
    if (cartData && Array.isArray(cartData.items)) {
      setCart(cartData);
    } else {
      setCart({ items: [], total: 0 }); // Reset to empty cart on error
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  const handleAddToCart = async (productId, quantity) => {
    await addToCart(productId, quantity);
    getCart(); // Refresh cart
  };

  const handleRemoveFromCart = async (cartItemId) => {
    await removeFromCart(cartItemId);
    getCart(); // Refresh cart
  };

  const handleUpdateQuantity = async (cartItemId, newQuantity) => {
    await updateCartItemQuantity(cartItemId, newQuantity);
    getCart(); // Refresh cart
  };

  const handleSubmitCheckout = async () => {
    try {
      const receiptData = await checkout();
      setReceipt(receiptData);
      setIsCheckingOut(false);
      getCart(); // Refresh cart to show it's empty
    } catch (err) {
      alert('Checkout failed.');
    }
  };

  return (
    <div className="App">
      <header>
        <h1>MERN Stack E-Commerce</h1>
      </header>
      <main>
        <ProductList onAddToCart={handleAddToCart} />
        <Cart
          cart={cart}
          onRemoveFromCart={handleRemoveFromCart}
          onCheckout={() => setIsCheckingOut(true)}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </main>

      {isCheckingOut && (
        <CheckoutForm
          onClose={() => setIsCheckingOut(false)}
          onSubmit={handleSubmitCheckout}
        />
      )}
      
      {receipt && (
        <ReceiptModal
          receipt={receipt}
          onClose={() => setReceipt(null)}
        />
      )}
    </div>
  );
}

export default App;