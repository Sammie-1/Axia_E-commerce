require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Product = require("../models/Product");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

const seedUsers = async () => {
  const users = [
    {
      name: "Admin User",
      email: "admin@ecommerce.com",
      password: await bcrypt.hash("admin123", 12),
      role: "admin",
    },
    {
      name: "John Doe",
      email: "john@example.com",
      password: await bcrypt.hash("user123", 12),
      role: "user",
      address: {
        street: "123 Main St",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
      },
    },
  ];

  await User.insertMany(users);
  console.log("Users seeded");
};

const seedProducts = async () => {
  const products = [
    {
      name: "iPhone 15 Pro",
      description:
        "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system",
      price: 999.99,
      category: "Electronics",
      subcategory: "Smartphones",
      brand: "Apple",
      images: ["iphone15pro-1.jpg", "iphone15pro-2.jpg"],
      stock: 50,
      ratings: { average: 4.8, count: 124 },
      features: [
        "A17 Pro chip",
        "Pro camera system",
        "Titanium design",
        "5G capability",
      ],
      specifications: new Map([
        ["Display", "6.1-inch Super Retina XDR"],
        ["Storage", "128GB"],
        ["Camera", "48MP Main + 12MP Ultra Wide + 12MP Telephoto"],
        ["Battery", "Up to 23 hours video playback"],
      ]),
    },
    {
      name: "MacBook Air M2",
      description:
        "Supercharged by M2 chip. Incredibly thin and light laptop with all-day battery life",
      price: 1199.99,
      category: "Electronics",
      subcategory: "Laptops",
      brand: "Apple",
      images: ["macbook-air-m2-1.jpg", "macbook-air-m2-2.jpg"],
      stock: 30,
      ratings: { average: 4.7, count: 89 },
      features: [
        "M2 chip",
        "13.6-inch Liquid Retina display",
        "All-day battery",
        "Ultra-thin design",
      ],
      specifications: new Map([
        ["Processor", "Apple M2 chip"],
        ["Memory", "8GB unified memory"],
        ["Storage", "256GB SSD"],
        ["Display", "13.6-inch Liquid Retina"],
      ]),
    },
    {
      name: "Nike Air Max 270",
      description: "Lifestyle shoe with large Max Air unit for all-day comfort",
      price: 150.0,
      category: "Clothing",
      subcategory: "Shoes",
      brand: "Nike",
      images: ["nike-air-max-270-1.jpg", "nike-air-max-270-2.jpg"],
      stock: 100,
      ratings: { average: 4.5, count: 256 },
      features: [
        "Max Air cushioning",
        "Breathable mesh upper",
        "Rubber outsole",
        "Lifestyle design",
      ],
      specifications: new Map([
        ["Material", "Mesh and synthetic"],
        ["Sole", "Rubber"],
        ["Closure", "Lace-up"],
        ["Fit", "True to size"],
      ]),
    },
    {
      name: 'Samsung 55" QLED 4K TV',
      description: "4K QLED TV with Quantum HDR and smart TV features",
      price: 899.99,
      category: "Electronics",
      subcategory: "Televisions",
      brand: "Samsung",
      images: ["samsung-qled-tv-1.jpg", "samsung-qled-tv-2.jpg"],
      stock: 25,
      ratings: { average: 4.6, count: 78 },
      features: ["4K QLED display", "Quantum HDR", "Smart TV", "Voice control"],
      specifications: new Map([
        ["Screen Size", "55 inches"],
        ["Resolution", "4K Ultra HD"],
        ["Display Type", "QLED"],
        ["Smart Platform", "Tizen OS"],
      ]),
    },
    {
      name: "Adidas Ultraboost 22",
      description:
        "High-performance running shoes with responsive Boost midsole",
      price: 180.0,
      category: "Clothing",
      subcategory: "Shoes",
      brand: "Adidas",
      images: ["adidas-ultraboost-1.jpg", "adidas-ultraboost-2.jpg"],
      stock: 75,
      ratings: { average: 4.4, count: 167 },
      features: [
        "Boost midsole",
        "Primeknit upper",
        "Continental rubber outsole",
        "Energy return",
      ],
      specifications: new Map([
        ["Upper", "Primeknit"],
        ["Midsole", "Boost"],
        ["Outsole", "Continental rubber"],
        ["Drop", "10mm"],
      ]),
    },
    {
      name: "The Great Gatsby",
      description: "Classic American novel by F. Scott Fitzgerald",
      price: 12.99,
      category: "Books",
      subcategory: "Fiction",
      brand: "Scribner",
      images: ["great-gatsby-1.jpg"],
      stock: 200,
      ratings: { average: 4.2, count: 1024 },
      features: ["Classic literature", "Paperback", "180 pages", "English"],
      specifications: new Map([
        ["Author", "F. Scott Fitzgerald"],
        ["Publisher", "Scribner"],
        ["Pages", "180"],
        ["Language", "English"],
      ]),
    },
  ];

  await Product.insertMany(products);
  console.log("Products seeded");
};

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany({});
    await Product.deleteMany({});

    await seedUsers();
    await seedProducts();

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedData();
