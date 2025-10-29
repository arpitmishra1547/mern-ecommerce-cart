import React from 'react';

function CartItem({ item, onRemoveFromCart, onUpdateQuantity }) {
  const handleRemove = () => {
    onRemoveFromCart(item._id);
  };

  const handleQuantityChange = (e) => {
    const newQuantity = e.target.value;
    // Prevent sending an update while the user is clearing the input.
    if (newQuantity === '') {
      return;
    }
    // The parent component will handle the API call.
    onUpdateQuantity(item._id, newQuantity);
  };

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <h4>{item.name}</h4>
        <p className="cart-item-details">
          <span>${item.price.toFixed(2)} x</span>
          <input
            type="number"
            className="quantity-input"
            value={item.quantity}
            onChange={handleQuantityChange}
            min="0" // The backend will treat a quantity of 0 as a removal.
          />
          <span>
            = <strong>${(item.price * item.quantity).toFixed(2)}</strong>
          </span>
        </p>
      </div>
      <button onClick={handleRemove} className="remove-btn">
        Remove
      </button>
    </div>
  );
}

export default CartItem;