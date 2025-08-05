# E-commerce Platform Backend

A production-grade e-commerce platform backend built with Node.js, Express, and MongoDB. Features user authentication, product management, shopping cart, order processing, and admin functionality.

## Features

- **User Management**: Registration, login, profile management with JWT authentication
- **Product Catalog**: Browse products with categories, filtering, and search
- **Shopping Cart**: Add/remove items, quantity management, persistent cart
- **Order Processing**: Checkout flow, order tracking, cancellation
- **Admin Panel**: Product CRUD, order management, user management, dashboard analytics

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens with bcrypt password hashing
- **Validation**: Built-in MongoDB validation

## Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Environment Setup**
   Create `.env` file with:

   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

3. **Start MongoDB**

   ```bash
   # Using MongoDB Compass or mongod command
   mongod
   ```

4. **Seed Database** (Optional)

   ```bash
   node scripts/seedData.js
   ```

5. **Start Server**
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products

- `GET /api/products` - Get products (with filtering/pagination)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get categories
- `GET /api/products/brands` - Get brands
- `GET /api/products/related/:id` - Get related products

### Shopping Cart

- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove/:productId` - Remove item
- `DELETE /api/cart/clear` - Clear cart

### Orders

- `POST /api/orders/checkout` - Place order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders/:id/cancel` - Cancel order

### Admin (Requires admin role)

- `GET /api/admin/dashboard` - Admin dashboard stats
- `GET /api/admin/products` - Get all products
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Deactivate product
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/users` - Get all users

## Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer your_jwt_token_here
```

## Default Users (after seeding)

- **Admin**: admin@ecommerce.com / admin123
- **User**: john@example.com / user123

## Product Categories

- Electronics (Smartphones, Laptops, Televisions)
- Clothing (Shoes, Apparel)
- Books (Fiction, Non-fiction)
- Home & Kitchen
- Sports
- Beauty
- Toys
- Automotive

## Order Statuses

- `pending` - Order placed, payment pending
- `processing` - Payment confirmed, preparing shipment
- `shipped` - Order shipped with tracking
- `delivered` - Order delivered successfully
- `cancelled` - Order cancelled

## Database Schema

### User

- name, email, password (hashed)
- role (user/admin)
- address information
- timestamps

### Product

- name, description, price
- category, subcategory, brand
- images array, stock quantity
- ratings (average/count)
- features, specifications
- active status, timestamps

### Cart

- user reference
- items array (product, quantity, price)
- calculated total amount

### Order

- auto-generated order number
- user reference, items array
- total amount, status
- shipping address, payment info
- tracking details, timestamps

## Error Handling

The API returns consistent error responses:

```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Development

```bash
# Install dependencies
npm install

# Start development server with nodemon
npm run dev

# Seed database with test data
node scripts/seedData.js
```
