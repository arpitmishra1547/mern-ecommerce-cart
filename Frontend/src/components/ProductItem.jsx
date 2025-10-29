import React from 'react';

function ProductItem({ product, onAddToCart }) {
  const handleAddToCart = () => {
    onAddToCart(product._id, 1);
  };

  return (
    <div className="item-card">
      <img src={product.imageUrl || 'https://via.placeholder.com/150'} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price.toFixed(2)}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductItem;