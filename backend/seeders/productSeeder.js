const mongoose = require('mongoose');
const Product = require('../models/Product');
const connectDB = require('../config/database');
require('dotenv').config();

const products = [
  {
    name: "iPhone 15 Pro Max",
    description: "The most powerful iPhone ever with A17 Pro chip, 48MP main camera, and titanium design.",
    price: 1199,
    stock: 25,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
    ratings: 4.8,
    numReviews: 124
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Experience the power of Galaxy AI with built-in S Pen, 200MP camera, and stunning display.",
    price: 1299,
    stock: 30,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
    ratings: 4.7,
    numReviews: 98
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancellation with exceptional sound quality.",
    price: 399,
    stock: 50,
    category: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    ratings: 4.9,
    numReviews: 256
  },
  {
    name: "Premium Leather Jacket",
    description: "Genuine leather jacket with classic design, perfect for any occasion.",
    price: 249,
    stock: 40,
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    ratings: 4.5,
    numReviews: 67
  },
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with Air cushioning technology.",
    price: 150,
    stock: 100,
    category: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    ratings: 4.6,
    numReviews: 189
  },
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel.",
    price: 18,
    stock: 200,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    ratings: 4.9,
    numReviews: 342
  },
  {
    name: "Atomic Habits",
    description: "Tiny changes, remarkable results by James Clear.",
    price: 22,
    stock: 150,
    category: "Books",
    imageUrl: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400",
    ratings: 4.8,
    numReviews: 567
  },
  {
    name: "Professional Yoga Mat",
    description: "Eco-friendly non-slip yoga mat with alignment lines.",
    price: 35,
    stock: 80,
    category: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=400",
    ratings: 4.4,
    numReviews: 123
  }
];

const importProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    console.log('✅ Existing products deleted');
    await Product.insertMany(products);
    console.log(`✅ ${products.length} products imported successfully`);
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

importProducts();
