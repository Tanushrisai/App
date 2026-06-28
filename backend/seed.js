const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

const users = [
  { name: 'Admin User', email: 'admin@store.com', password: 'admin123', role: 'admin' },
  { name: 'Jane Smith', email: 'jane@example.com', password: 'password123', role: 'user' },
  { name: 'John Doe', email: 'john@example.com', password: 'password123', role: 'user' }
];

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and exceptional sound quality. Perfect for music lovers and professionals.',
    price: 299.99, comparePrice: 399.99, category: 'Electronics', brand: 'SoundPro',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
    stock: 45, featured: true, tags: ['headphones', 'wireless', 'audio'],
    sku: 'ELEC-001'
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with Cherry MX switches, anti-ghosting, and aluminum frame. Designed for competitive gaming.',
    price: 149.99, comparePrice: 199.99, category: 'Electronics', brand: 'GameTech',
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'],
    stock: 30, featured: false, tags: ['keyboard', 'gaming', 'mechanical'],
    sku: 'ELEC-002'
  },
  {
    name: 'Running Shoes Pro X',
    description: 'Lightweight, breathable running shoes with advanced cushioning technology. Ideal for long-distance running and everyday training.',
    price: 119.99, comparePrice: 149.99, category: 'Sports', brand: 'FleetFoot',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'],
    stock: 78, featured: true, tags: ['shoes', 'running', 'sports'],
    sku: 'SPRT-001'
  },
  {
    name: 'Organic Cotton T-Shirt',
    description: '100% organic cotton, sustainably sourced and ethically manufactured. Available in multiple colors and sizes.',
    price: 29.99, comparePrice: 0, category: 'Clothing', brand: 'EcoWear',
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
    stock: 200, featured: false, tags: ['shirt', 'organic', 'cotton'],
    sku: 'CLTH-001'
  },
  {
    name: 'Smart Home Hub',
    description: 'Central control for all your smart home devices. Compatible with Alexa, Google Home, and Apple HomeKit.',
    price: 89.99, comparePrice: 119.99, category: 'Electronics', brand: 'HomeSync',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'],
    stock: 55, featured: true, tags: ['smart home', 'iot', 'hub'],
    sku: 'ELEC-003'
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip, eco-friendly yoga mat with alignment lines and carrying strap. Extra thick for superior joint protection.',
    price: 49.99, comparePrice: 69.99, category: 'Sports', brand: 'ZenFlow',
    images: ['https://images.unsplash.com/photo-1601925228158-f9e6ab74b50b?w=400'],
    stock: 90, featured: false, tags: ['yoga', 'fitness', 'mat'],
    sku: 'SPRT-002'
  },
  {
    name: 'JavaScript: The Complete Guide',
    description: 'Comprehensive guide to modern JavaScript, ES2024, and beyond. Covers fundamentals to advanced patterns and frameworks.',
    price: 39.99, comparePrice: 59.99, category: 'Books', brand: 'TechPress',
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'],
    stock: 120, featured: false, tags: ['programming', 'javascript', 'coding'],
    sku: 'BOOK-001'
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated 32oz water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof.',
    price: 34.99, comparePrice: 44.99, category: 'Sports', brand: 'HydroLife',
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'],
    stock: 150, featured: false, tags: ['bottle', 'hydration', 'eco'],
    sku: 'SPRT-003'
  },
  {
    name: '4K Webcam Ultra',
    description: '4K resolution webcam with built-in ring light, autofocus, and noise-cancelling microphone. Perfect for streaming and video calls.',
    price: 199.99, comparePrice: 249.99, category: 'Electronics', brand: 'ClearVision',
    images: ['https://images.unsplash.com/photo-1587826309272-b7a738572e22?w=400'],
    stock: 25, featured: true, tags: ['webcam', 'streaming', '4k'],
    sku: 'ELEC-004'
  },
  {
    name: 'Ceramic Plant Pot Set',
    description: 'Set of 3 minimalist ceramic pots in varying sizes, with drainage holes and matching saucers. Perfect for succulents and herbs.',
    price: 44.99, comparePrice: 59.99, category: 'Home & Garden', brand: 'GreenSpace',
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400'],
    stock: 60, featured: false, tags: ['plants', 'home', 'decor'],
    sku: 'HOME-001'
  },
  {
    name: 'Vitamin C Serum',
    description: 'Medical-grade vitamin C serum with hyaluronic acid and niacinamide. Brightens skin and reduces fine lines.',
    price: 54.99, comparePrice: 79.99, category: 'Beauty', brand: 'LumineX',
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'],
    stock: 80, featured: false, tags: ['skincare', 'vitamin c', 'serum'],
    sku: 'BEUT-001'
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: '360° surround sound, waterproof IPX7, 20-hour playtime. Compact design ideal for outdoor adventures.',
    price: 79.99, comparePrice: 99.99, category: 'Electronics', brand: 'SoundPro',
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400'],
    stock: 42, featured: true, tags: ['speaker', 'bluetooth', 'portable'],
    sku: 'ELEC-005'
  }
];

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
  console.log('Connected to MongoDB');

  await Promise.all([User.deleteMany(), Product.deleteMany(), Order.deleteMany(), Cart.deleteMany()]);
  console.log('Cleared existing data');

  const createdUsers = await User.insertMany(users);
  const adminUser = createdUsers[0];
  console.log(`Created ${createdUsers.length} users`);

  const createdProducts = await Product.insertMany(products.map(p => ({ ...p, createdBy: adminUser._id })));
  console.log(`Created ${createdProducts.length} products`);

  // Create a sample order
  const sampleOrder = await Order.create({
    user: createdUsers[1]._id,
    orderItems: [
      { product: createdProducts[0]._id, name: createdProducts[0].name, image: createdProducts[0].images[0], price: createdProducts[0].price, quantity: 1 },
      { product: createdProducts[2]._id, name: createdProducts[2].name, image: createdProducts[2].images[0], price: createdProducts[2].price, quantity: 2 }
    ],
    shippingAddress: { street: '123 Main St', city: 'San Francisco', state: 'CA', zip: '94102', country: 'US' },
    paymentMethod: 'Credit Card',
    itemsPrice: 539.97, shippingPrice: 0, taxPrice: 43.20, totalPrice: 583.17,
    isPaid: true, paidAt: new Date(),
    status: 'Shipped',
    trackingNumber: 'TRK-1234567890',
    statusHistory: [
      { status: 'Pending', note: 'Order placed' },
      { status: 'Processing', note: 'Payment confirmed' },
      { status: 'Shipped', note: 'Package dispatched', updatedBy: adminUser._id }
    ]
  });
  console.log(`Created sample order: ${sampleOrder._id}`);

  console.log('\n✅ Database seeded successfully!');
  console.log('\n📋 Demo Accounts:');
  console.log('  Admin: admin@store.com / admin123');
  console.log('  User:  jane@example.com / password123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
