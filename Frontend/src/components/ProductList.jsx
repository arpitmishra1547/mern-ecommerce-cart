import React, { useState, useEffect } from 'react';
import ProductItem from './ProductItem.jsx'; // Make sure this is .jsx
import { fetchProducts } from '../api';

function ProductList({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchProducts();
        if (Array.isArray(data)) {
          setProducts(data);
        } else {
          setError(data.message || 'Failed to fetch products.');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="product-list">
        <h2>Products</h2>
        <p>Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-list">
        <h2>Products</h2>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <h2>Products</h2>
      <div className="items-container">
        {products.length === 0 ? (
          <p>(No products found. Did you seed your database?)</p>
        ) : (
          products.map(product => (
            <ProductItem 
              key={product._id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ProductList;