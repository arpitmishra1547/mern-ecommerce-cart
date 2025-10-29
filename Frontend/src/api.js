const BASE_URL = 'http://localhost:5001/api';

// Fetch all products
export const fetchProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  return await response.json();
};

// Fetch all cart items
export const fetchCart = async () => {
  const response = await fetch(`${BASE_URL}/cart`);
  return await response.json();
};

// Add an item to the cart
export const addToCart = async (productId, quantity) => {
  const response = await fetch(`${BASE_URL}/cart`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ productId, quantity }),
  });
  return await response.json();
};

// Remove an item from the cart
export const removeFromCart = async (cartItemId) => {
  const response = await fetch(`${BASE_URL}/cart/${cartItemId}`, {
    method: 'DELETE',
  });
  return await response.json();
};

// Update an item's quantity in the cart
export const updateCartItemQuantity = async (cartItemId, newQuantity) => {
  const response = await fetch(`${BASE_URL}/cart/${cartItemId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ newQuantity }),
  });
  return await response.json();
};

// Checkout
export const checkout = async () => {
  const response = await fetch(`${BASE_URL}/checkout`, {
    method: 'POST',
  });
  return await response.json();
};