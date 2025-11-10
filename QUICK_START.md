# BuyGeniX Quick Start Guide

## 🚀 Commands to Run

### 1. Database Setup
```bash
cd database
npm install
npm run seed
```

### 2. Backend Setup
```bash
cd ../backend
npm install
npm start
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

## 🌐 Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 👤 Login Credentials

**Admin Account:**
- Email: admin@buygenix.com
- Password: admin123

## ✅ Verification Steps

1. **Check Backend**: Visit http://localhost:5000/api/health
2. **Check Products**: Visit http://localhost:5000/api/products
3. **Check Frontend**: Visit http://localhost:3000
4. **Test Login**: Use admin credentials above

## 🛠️ Troubleshooting

**Products not showing?**
1. Ensure MongoDB is running
2. Run `npm run seed` in database folder
3. Check backend console for errors
4. Verify API endpoints work

**Images not loading?**
- Using Picsum Photos (reliable image service)
- Images should load automatically

**CORS errors?**
- Backend includes CORS middleware
- Frontend should connect to localhost:5000

## 📦 What's Included

- ✅ 30 Products across 7 categories
- ✅ Working image URLs (Picsum Photos)
- ✅ Admin user account
- ✅ Complete e-commerce functionality
- ✅ Responsive design
- ✅ Shopping cart & checkout
- ✅ Order management