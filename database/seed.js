const mongoose = require('mongoose');
require('dotenv').config({ path: '../backend/.env' });

// Import models
const Product = require('../backend/models/Product');
const User = require('../backend/models/User');

// Sample products data
const sampleProducts = [
  // Electronics
  {
    name: "iPhone 15 Pro Max",
    description: "The most advanced iPhone with titanium design, A17 Pro chip, and professional camera system.",
    price: 1199.99,
    category: "Electronics",
    brand: "Apple",
    stock: 50,
    images: ["https://via.placeholder.com/400x400/667eea/ffffff?text=iPhone+15"],
    rating: { average: 4.8, count: 245 },
    specifications: {
      "Screen Size": "6.7 inches",
      "Storage": "256GB",
      "Camera": "48MP Pro camera system",
      "Battery": "Up to 29 hours video playback"
    },
    featured: true
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with S Pen, advanced AI features, and exceptional camera quality.",
    price: 1299.99,
    category: "Electronics",
    brand: "Samsung",
    stock: 35,
    images: ["https://via.placeholder.com/400x400/764ba2/ffffff?text=Galaxy+S24"],
    rating: { average: 4.7, count: 189 },
    specifications: {
      "Screen Size": "6.8 inches",
      "Storage": "512GB",
      "Camera": "200MP main camera",
      "S Pen": "Included"
    },
    featured: true
  },
  {
    name: "MacBook Air M3",
    description: "Incredibly thin and light laptop with M3 chip, all-day battery life, and stunning Retina display.",
    price: 1099.99,
    category: "Electronics",
    brand: "Apple",
    stock: 25,
    images: ["https://via.placeholder.com/400x400/667eea/ffffff?text=MacBook+Air"],
    rating: { average: 4.9, count: 156 },
    specifications: {
      "Processor": "Apple M3 chip",
      "Memory": "8GB unified memory",
      "Storage": "256GB SSD",
      "Display": "13.6-inch Liquid Retina"
    },
    featured: true
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise canceling wireless headphones with premium sound quality.",
    price: 399.99,
    category: "Electronics",
    brand: "Sony",
    stock: 60,
    images: ["https://via.placeholder.com/400x400/34495e/ffffff?text=Sony+WH1000XM5"],
    rating: { average: 4.6, count: 892 },
    specifications: {
      "Type": "Over-ear wireless",
      "Battery": "30 hours",
      "Noise Canceling": "Yes",
      "Connectivity": "Bluetooth 5.2"
    },
    featured: false
  },
  {
    name: "iPad Pro 12.9",
    description: "Most advanced iPad with M2 chip, Liquid Retina XDR display, and Apple Pencil support.",
    price: 1099.00,
    category: "Electronics",
    brand: "Apple",
    stock: 30,
    images: ["https://via.placeholder.com/400x400/667eea/ffffff?text=iPad+Pro"],
    rating: { average: 4.8, count: 234 },
    specifications: {
      "Screen": "12.9-inch Liquid Retina XDR",
      "Processor": "Apple M2 chip",
      "Storage": "128GB",
      "Camera": "12MP Wide and Ultra Wide"
    },
    featured: true
  },
  {
    name: "Dell XPS 13 Laptop",
    description: "Ultra-portable laptop with InfinityEdge display and premium build quality.",
    price: 999.99,
    category: "Electronics",
    brand: "Dell",
    stock: 40,
    images: ["https://via.placeholder.com/400x400/2980b9/ffffff?text=Dell+XPS13"],
    rating: { average: 4.5, count: 167 },
    specifications: {
      "Processor": "Intel Core i7",
      "Memory": "16GB RAM",
      "Storage": "512GB SSD",
      "Display": "13.4-inch FHD+"
    },
    featured: false
  },

  // Clothing
  {
    name: "Levi's 501 Original Jeans",
    description: "Classic straight-leg jeans with authentic fit and timeless style.",
    price: 89.99,
    category: "Clothing",
    brand: "Levi's",
    stock: 75,
    images: ["https://via.placeholder.com/400x400/2c3e50/ffffff?text=Levi's+501"],
    rating: { average: 4.3, count: 567 },
    specifications: {
      "Fit": "Straight leg",
      "Material": "100% Cotton",
      "Wash": "Medium blue",
      "Sizes": "28-40 waist"
    },
    featured: false
  },
  {
    name: "Nike Dri-FIT T-Shirt",
    description: "Moisture-wicking athletic t-shirt for superior comfort during workouts.",
    price: 29.99,
    category: "Clothing",
    brand: "Nike",
    stock: 120,
    images: ["https://via.placeholder.com/400x400/e74c3c/ffffff?text=Nike+Dri-FIT"],
    rating: { average: 4.4, count: 789 },
    specifications: {
      "Material": "100% Polyester",
      "Fit": "Regular",
      "Technology": "Dri-FIT",
      "Sizes": "XS-XXL"
    },
    featured: false
  },
  {
    name: "Adidas Hoodie",
    description: "Comfortable cotton blend hoodie with iconic 3-stripes design.",
    price: 65.00,
    category: "Clothing",
    brand: "Adidas",
    stock: 85,
    images: ["https://via.placeholder.com/400x400/27ae60/ffffff?text=Adidas+Hoodie"],
    rating: { average: 4.2, count: 456 },
    specifications: {
      "Material": "70% Cotton, 30% Polyester",
      "Style": "Pullover hoodie",
      "Features": "Kangaroo pocket",
      "Sizes": "S-XXL"
    },
    featured: false
  },
  {
    name: "H&M Casual Dress",
    description: "Elegant casual dress perfect for everyday wear and special occasions.",
    price: 49.99,
    category: "Clothing",
    brand: "H&M",
    stock: 95,
    images: ["https://via.placeholder.com/400x400/8e44ad/ffffff?text=H%26M+Dress"],
    rating: { average: 4.1, count: 234 },
    specifications: {
      "Material": "95% Viscose, 5% Elastane",
      "Length": "Midi",
      "Style": "A-line",
      "Sizes": "XS-XL"
    },
    featured: false
  },

  // Sports
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with Max Air unit for exceptional cushioning and style.",
    price: 150.00,
    category: "Sports",
    brand: "Nike",
    stock: 100,
    images: ["https://via.placeholder.com/400x400/ff6b6b/ffffff?text=Nike+Air+Max"],
    rating: { average: 4.5, count: 324 },
    specifications: {
      "Type": "Running Shoes",
      "Material": "Mesh and synthetic",
      "Sole": "Rubber with Max Air",
      "Sizes": "US 6-13"
    },
    featured: false
  },
  {
    name: "Adidas Ultraboost 22",
    description: "Premium running shoes with responsive Boost midsole and Primeknit upper.",
    price: 180.00,
    category: "Sports",
    brand: "Adidas",
    stock: 80,
    images: ["https://via.placeholder.com/400x400/3498db/ffffff?text=Ultraboost+22"],
    rating: { average: 4.7, count: 567 },
    specifications: {
      "Type": "Running Shoes",
      "Technology": "Boost midsole",
      "Upper": "Primeknit",
      "Sizes": "US 6-14"
    },
    featured: true
  },
  {
    name: "Wilson Tennis Racket",
    description: "Professional tennis racket with excellent control and power for all skill levels.",
    price: 129.99,
    category: "Sports",
    brand: "Wilson",
    stock: 45,
    images: ["https://via.placeholder.com/400x400/f39c12/ffffff?text=Wilson+Racket"],
    rating: { average: 4.3, count: 123 },
    specifications: {
      "Weight": "300g",
      "Head Size": "100 sq in",
      "String Pattern": "16x19",
      "Grip Size": "4 1/4"
    },
    featured: false
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with superior grip and cushioning for all yoga practices.",
    price: 39.99,
    category: "Sports",
    brand: "Manduka",
    stock: 150,
    images: ["https://via.placeholder.com/400x400/9b59b6/ffffff?text=Yoga+Mat"],
    rating: { average: 4.6, count: 890 },
    specifications: {
      "Thickness": "6mm",
      "Material": "TPE",
      "Size": "72\" x 24\"",
      "Features": "Non-slip surface"
    },
    featured: false
  },

  // Books
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel.",
    price: 16.99,
    category: "Books",
    brand: "Harriman House",
    stock: 200,
    images: ["https://via.placeholder.com/400x400/27ae60/ffffff?text=Psychology+Money"],
    rating: { average: 4.6, count: 1234 },
    specifications: {
      "Author": "Morgan Housel",
      "Pages": "256",
      "Format": "Paperback",
      "Language": "English"
    },
    featured: true
  },
  {
    name: "Atomic Habits",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones by James Clear.",
    price: 18.99,
    category: "Books",
    brand: "Avery",
    stock: 180,
    images: ["https://via.placeholder.com/400x400/e67e22/ffffff?text=Atomic+Habits"],
    rating: { average: 4.8, count: 2156 },
    specifications: {
      "Author": "James Clear",
      "Pages": "320",
      "Format": "Hardcover",
      "Language": "English"
    },
    featured: true
  },
  {
    name: "The Lean Startup",
    description: "How Today's Entrepreneurs Use Continuous Innovation to Create Radically Successful Businesses.",
    price: 15.99,
    category: "Books",
    brand: "Crown Business",
    stock: 120,
    images: ["https://via.placeholder.com/400x400/2ecc71/ffffff?text=Lean+Startup"],
    rating: { average: 4.4, count: 876 },
    specifications: {
      "Author": "Eric Ries",
      "Pages": "336",
      "Format": "Paperback",
      "Language": "English"
    },
    featured: false
  },
  {
    name: "Think and Grow Rich",
    description: "Napoleon Hill's timeless classic on success and wealth building principles.",
    price: 12.99,
    category: "Books",
    brand: "TarcherPerigee",
    stock: 250,
    images: ["https://via.placeholder.com/400x400/34495e/ffffff?text=Think+Grow+Rich"],
    rating: { average: 4.5, count: 1567 },
    specifications: {
      "Author": "Napoleon Hill",
      "Pages": "320",
      "Format": "Paperback",
      "Language": "English"
    },
    featured: false
  },

  // Home
  {
    name: "Dyson V15 Detect",
    description: "Powerful cordless vacuum with laser dust detection and advanced filtration.",
    price: 749.99,
    category: "Home",
    brand: "Dyson",
    stock: 15,
    images: ["https://via.placeholder.com/400x400/9b59b6/ffffff?text=Dyson+V15"],
    rating: { average: 4.7, count: 89 },
    specifications: {
      "Type": "Cordless Vacuum",
      "Runtime": "Up to 60 minutes",
      "Filtration": "HEPA",
      "Weight": "6.8 lbs"
    },
    featured: true
  },
  {
    name: "Instant Pot Duo 7-in-1",
    description: "Multi-functional electric pressure cooker that replaces 7 kitchen appliances.",
    price: 99.99,
    category: "Home",
    brand: "Instant Pot",
    stock: 75,
    images: ["https://via.placeholder.com/400x400/e74c3c/ffffff?text=Instant+Pot"],
    rating: { average: 4.6, count: 1234 },
    specifications: {
      "Capacity": "6 Quart",
      "Functions": "7-in-1",
      "Material": "Stainless Steel",
      "Safety": "10+ safety features"
    },
    featured: false
  },
  {
    name: "Philips Air Fryer",
    description: "Healthy cooking with rapid air technology for crispy results with little to no oil.",
    price: 149.99,
    category: "Home",
    brand: "Philips",
    stock: 60,
    images: ["https://via.placeholder.com/400x400/3498db/ffffff?text=Air+Fryer"],
    rating: { average: 4.4, count: 567 },
    specifications: {
      "Capacity": "4.1 Quart",
      "Technology": "Rapid Air",
      "Temperature": "Up to 400°F",
      "Timer": "60 minutes"
    },
    featured: false
  },
  {
    name: "KitchenAid Stand Mixer",
    description: "Professional-grade stand mixer perfect for baking and cooking enthusiasts.",
    price: 379.99,
    category: "Home",
    brand: "KitchenAid",
    stock: 25,
    images: ["https://via.placeholder.com/400x400/e67e22/ffffff?text=KitchenAid"],
    rating: { average: 4.8, count: 345 },
    specifications: {
      "Capacity": "5 Quart",
      "Power": "325 Watts",
      "Speeds": "10 speeds",
      "Attachments": "3 included"
    },
    featured: true
  },

  // Beauty
  {
    name: "Fenty Beauty Foundation",
    description: "Full-coverage foundation with 40 shades for all skin tones.",
    price: 36.00,
    category: "Beauty",
    brand: "Fenty Beauty",
    stock: 80,
    images: ["https://via.placeholder.com/400x400/e74c3c/ffffff?text=Fenty+Foundation"],
    rating: { average: 4.4, count: 445 },
    specifications: {
      "Coverage": "Full coverage",
      "Finish": "Matte",
      "Shades": "40 available",
      "Size": "32ml"
    },
    featured: false
  },
  {
    name: "The Ordinary Niacinamide",
    description: "High-strength vitamin and zinc serum for blemish-prone skin.",
    price: 7.90,
    category: "Beauty",
    brand: "The Ordinary",
    stock: 200,
    images: ["https://via.placeholder.com/400x400/8e44ad/ffffff?text=Niacinamide"],
    rating: { average: 4.3, count: 1890 },
    specifications: {
      "Active": "10% Niacinamide + 1% Zinc",
      "Size": "30ml",
      "Skin Type": "All skin types",
      "Benefits": "Reduces blemishes"
    },
    featured: false
  },
  {
    name: "Rare Beauty Lipstick",
    description: "Soft matte liquid lipstick with comfortable long-wearing formula.",
    price: 20.00,
    category: "Beauty",
    brand: "Rare Beauty",
    stock: 150,
    images: ["https://via.placeholder.com/400x400/e91e63/ffffff?text=Rare+Lipstick"],
    rating: { average: 4.5, count: 678 },
    specifications: {
      "Finish": "Soft matte",
      "Formula": "Long-wearing",
      "Shades": "12 available",
      "Size": "5.1ml"
    },
    featured: false
  },
  {
    name: "CeraVe Moisturizer",
    description: "Daily facial moisturizing lotion with hyaluronic acid and ceramides.",
    price: 16.99,
    category: "Beauty",
    brand: "CeraVe",
    stock: 180,
    images: ["https://via.placeholder.com/400x400/3498db/ffffff?text=CeraVe"],
    rating: { average: 4.6, count: 1234 },
    specifications: {
      "Key Ingredients": "Hyaluronic Acid, Ceramides",
      "Size": "89ml",
      "Skin Type": "All skin types",
      "SPF": "SPF 30"
    },
    featured: true
  },

  // Toys
  {
    name: "LEGO Creator 3-in-1",
    description: "Build and rebuild 3 different models with this creative LEGO set.",
    price: 79.99,
    category: "Toys",
    brand: "LEGO",
    stock: 90,
    images: ["https://via.placeholder.com/400x400/f39c12/ffffff?text=LEGO+Creator"],
    rating: { average: 4.7, count: 234 },
    specifications: {
      "Pieces": "597",
      "Age Range": "9-99",
      "Models": "3 different builds",
      "Theme": "Creator 3-in-1"
    },
    featured: false
  },
  {
    name: "Nintendo Switch Game",
    description: "Popular adventure game for Nintendo Switch with hours of entertainment.",
    price: 59.99,
    category: "Toys",
    brand: "Nintendo",
    stock: 120,
    images: ["https://via.placeholder.com/400x400/e74c3c/ffffff?text=Switch+Game"],
    rating: { average: 4.8, count: 567 },
    specifications: {
      "Platform": "Nintendo Switch",
      "Genre": "Adventure",
      "Players": "1-4",
      "Rating": "E for Everyone"
    },
    featured: true
  },
  {
    name: "Barbie Dreamhouse",
    description: "3-story dollhouse with elevator, lights, sounds, and 70+ accessories.",
    price: 199.99,
    category: "Toys",
    brand: "Mattel",
    stock: 35,
    images: ["https://via.placeholder.com/400x400/e91e63/ffffff?text=Barbie+House"],
    rating: { average: 4.5, count: 345 },
    specifications: {
      "Stories": "3 stories",
      "Rooms": "8 rooms",
      "Features": "Elevator, lights, sounds",
      "Age Range": "3-9 years"
    },
    featured: false
  },
  {
    name: "Hot Wheels Track Set",
    description: "Ultimate racing track set with loops, curves, and launcher for endless fun.",
    price: 49.99,
    category: "Toys",
    brand: "Hot Wheels",
    stock: 85,
    images: ["https://via.placeholder.com/400x400/ff6b6b/ffffff?text=Hot+Wheels"],
    rating: { average: 4.3, count: 456 },
    specifications: {
      "Track Length": "20+ feet",
      "Features": "Loops and curves",
      "Cars Included": "2 cars",
      "Age Range": "4+ years"
    },
    featured: false
  }
];

// Sample admin user
const adminUser = {
  name: "Admin User",
  email: "admin@buygenix.com",
  password: "admin123",
  role: "admin"
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/buygenix');
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Inserted sample products');

    // Insert admin user
    await User.create(adminUser);
    console.log('Created admin user');

    console.log('Database seeded successfully!');
    console.log('Admin credentials: admin@buygenix.com / admin123');
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

// Run the seed function
seedDatabase();