import React from 'react';
import CartItem from './CartItem.jsx';

function Cart({ cart, onRemoveFromCart, onCheckout, onUpdateQuantity }) {
  const items = cart?.items ?? [];
  const total = cart?.total ?? 0;

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <CartItem
              key={item._id}
              item={item}
              onRemoveFromCart={onRemoveFromCart}
              onUpdateQuantity={onUpdateQuantity}
            />
          ))}

         
          <hr />
          <div className="cart-total">
            <h3>Total: ${total.toFixed(2)}</h3>
            <button onClick={onCheckout} className="checkout-btn">
              Checkout
            </button>
          </div>
         

        </>
      )}
    </div>
  );
}

export default Cart;