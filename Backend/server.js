const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

const corsOptions = {
  origin: 'http://localhost:5173',
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json());

mongoose.connect(process.env.DB_CONNECTION_STRING)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// --- Schemas ---
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  imageUrl: String,
});
const Product = mongoose.model('Product', productSchema);

// Cart Item Schema
const cartItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: String,
  price: Number,
  quantity: Number,
});
const CartItem = mongoose.model('CartItem', cartItemSchema);

// --- API Endpoints ---

app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products' });
  }
});

app.get('/', (req, res) => {
  res.send('Welcome to the MERN E-Commerce API!');
});

// GET /api/cart: Get cart items + total
app.get('/api/cart', async (req, res) => {
  try {
    const cartItems = await CartItem.find();
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    res.json({ items: cartItems, total: total });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching cart' });
  }
});

// POST /api/cart: Add {productId, qty}
app.post('/api/cart', async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cartItem = await CartItem.findOne({ productId: productId });
    
    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      // If no, create new cart item
      cartItem = new CartItem({
        productId: productId,
        name: product.name,
        price: product.price,
        quantity: quantity,
      });
      await cartItem.save();
    }
    res.status(201).json(cartItem);

  } catch (err) {
    res.status(500).json({ message: 'Error adding to cart' });
  }
});

// PUT /api/cart/:id: Update quantity
app.put('/api/cart/:id', async (req, res) => {
  try {
    const { newQuantity } = req.body;
    const cartItemId = req.params.id;

    const quantity = parseInt(newQuantity, 10);

    if (isNaN(quantity) || quantity < 0) {
      return res.status(400).json({ message: 'Invalid quantity' });
    }

    // If quantity is 0, remove the item, otherwise update it.
    if (quantity === 0) {
      await CartItem.findByIdAndDelete(cartItemId);
      res.json({ message: 'Item removed from cart' });
    } else {
      const updatedItem = await CartItem.findByIdAndUpdate(
        cartItemId,
        { quantity: quantity },
        { new: true } // This returns the updated document
      );
      if (!updatedItem) {
        return res.status(404).json({ message: 'Cart item not found' });
      }
      res.json(updatedItem);
    }
  } catch (err) {
    console.error('Error updating cart:', err);
    res.status(500).json({ message: 'Error updating cart item' });
  }
});

app.delete('/api/cart/:id', async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item removed from cart' });
  } catch (err) {
    res.status(500).json({ message: 'Error removing item' });
  }
});

// POST /api/checkout: Mock receipt
app.post('/api/checkout', async (req, res) => {
  try {
    const cartItems = await CartItem.find();
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const receipt = {
      items: cartItems,
      total: total,
      timestamp: new Date().toISOString()
    };
    
    // Clear the cart after checkout
    await CartItem.deleteMany({});
    
    res.json(receipt);
  } catch (err) {
    res.status(500).json({ message: 'Error during checkout' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
// bhai bas git ki pratice kar raha hu deriouly mat lena 
