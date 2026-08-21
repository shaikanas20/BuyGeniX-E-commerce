# BuyGeniX - E-Commerce Platform

A modern, full-stack e-commerce platform built with React, Node.js, and MongoDB.

## Features

- **Product Management**: Browse products with categories, search, and filtering
- **AI Recommendations**: Personalized product suggestions based on user behavior
- **Shopping Cart**: Add/remove items, quantity management
- **User Authentication**: Registration, login, profile management
- **Order Processing**: Secure checkout and order tracking
- **Admin Panel**: Product and order management
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **Frontend**: React, CSS3, JavaScript ES6+
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT tokens

## Project Structure

```
BuyGeniX/
├── frontend/          # React frontend application
├── backend/           # Node.js/Express API server
├── database/          # Database schemas and seed data
└── README.md
```

## Quick Start

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Frontend Setup**:
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Database Setup**:
   - Install MongoDB
   - Import seed data from `database/` folder

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/orders` - Create new order
- `GET /api/orders/:userId` - Get user orders
- `GET /api/recommendations/personalized` - Get AI-powered personalized recommendations
- `GET /api/recommendations/similar/:productId` - Get similar products
- `POST /api/recommendations/track` - Track user interactions for AI learning

## License

MIT License"# BuyGeniX" 
# BuyGeniX-E-commerce
