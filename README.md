# Mock E-Commerce Cart (Internship Assignment)

This is a full-stack MERN application built for a technical assignment. It includes a React frontend, a Node.js/Express backend, and a MongoDB database to simulate a basic e-commerce shopping cart.

## Features
* View a grid of products.
* Add products to a global cart.
* View all items in the cart.
* Update the quantity of items in the cart.
* Remove items from the cart.
* A complete mock checkout flow with a name/email form and a final receipt modal.
* Responsive design for mobile.

## Tech Stack
* **Frontend:** React (Vite)
* **Backend:** Node.js, Express
* **Database:** MongoDB (with Mongoose)

---

## 🚀 Setup and Installation

To run this project locally, you will need to run both the backend and frontend servers.

> **Note on Database:** You must add your own MongoDB `DB_CONNECTION_STRING` to a `.env` file in the `/backend` folder. You also must add your IP address to the MongoDB Atlas IP Whitelist. The database is `test` and the collections are `products` and `cartitems`.

### 1. Backend Setup
```bash
# 1. Go into the backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Create the .env file (and add your string)
touch .env

# 4. Run the server (with nodemon)
nodemon server.js
2. Frontend Setup
Bash

# 1. Open a new terminal and go into the frontend folder
cd frontend

# 2. Install dependencies
npm install

# 3. Run the React app
npm run dev