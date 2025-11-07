# BuyGeniX Setup Guide

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

## Installation Steps

### 1. Clone and Setup

```bash
cd BuyGeniX3
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in backend folder (already created):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/buygenix
JWT_SECRET=buygenix_super_secret_key_2024
NODE_ENV=development
```

### 3. Database Setup

```bash
cd ../database
npm install
npm run seed
```

This will create sample products and an admin user:
- **Admin Email**: admin@buygenix.com
- **Admin Password**: admin123

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Default Accounts

### Admin Account
- Email: admin@buygenix.com
- Password: admin123

### Test Customer Account
You can register a new customer account through the frontend.

## Features Included

### Customer Features
- ✅ User Registration & Login
- ✅ Product Browsing with Categories
- ✅ Product Search & Filtering
- ✅ Product Detail Pages
- ✅ Shopping Cart Management
- ✅ Secure Checkout Process
- ✅ Order History & Tracking
- ✅ User Profile Management

### Admin Features
- ✅ Product Management (CRUD)
- ✅ Order Management
- ✅ User Management
- ✅ Inventory Tracking

### Technical Features
- ✅ JWT Authentication
- ✅ Password Hashing
- ✅ Input Validation
- ✅ Error Handling
- ✅ Responsive Design
- ✅ RESTful API
- ✅ MongoDB Integration

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Users
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change password

## Troubleshooting

### MongoDB Connection Issues
1. Ensure MongoDB is running locally
2. Check the connection string in `.env`
3. For MongoDB Atlas, update the connection string

### Port Conflicts
- Backend runs on port 5000
- Frontend runs on port 3000
- Change ports in respective configuration files if needed

### CORS Issues
- CORS is configured in the backend
- Ensure frontend URL is allowed in CORS settings

## Development Notes

### Adding New Products
Use the database seed script or create products through the admin interface.

### Customizing Styles
- Global styles: `frontend/src/index.css`
- Component styles: Individual CSS files for each component

### Environment Variables
- Backend: `backend/.env`
- Frontend: `frontend/.env`

## Production Deployment

### Backend
1. Set production environment variables
2. Use a production MongoDB instance
3. Deploy to services like Heroku, AWS, or DigitalOcean

### Frontend
1. Build the production version: `npm run build`
2. Deploy to services like Netlify, Vercel, or AWS S3

### Security Considerations
- Change JWT secret in production
- Use HTTPS in production
- Implement rate limiting
- Add input sanitization
- Use environment variables for sensitive data

## Support

For issues or questions:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check network connectivity between frontend and backend