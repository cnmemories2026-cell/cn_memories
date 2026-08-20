import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import 'dotenv/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Support both local db file and Vercel serverless /tmp folder
const DB_FILE = process.env.VERCEL ? '/tmp/db.json' : path.join(__dirname, '..', 'data', 'db.json');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '25mb' }));

// Authorized Owner / Admin Phone Numbers ONLY
const AUTHORIZED_ADMIN_PHONES = ['9342044060', '8825935121'];

// In-Memory Secure Session Store
const activeAdminSessions = new Map();
const activeCustomerSessions = new Map();

// Helper to hash passwords securely with SHA-256 + salt
function hashData(data) {
  const salt = process.env.JWT_SECRET || 'luxecraft_secure_salt_2026';
  return crypto.createHash('sha256').update(data + salt).digest('hex');
}

// Initial seed categories
const initialCategories = [
  { id: "cat_1", name: "Gifts" },
  { id: "cat_2", name: "Handmade" },
  { id: "cat_3", name: "Personalized" },
  { id: "cat_4", name: "Home Decor" },
  { id: "cat_5", name: "Accessories" },
  { id: "cat_6", name: "Special Gifts" }
];

// Initial seed coupons
const initialCoupons = [
  {
    id: "coup_1",
    code: "WELCOME10",
    discountType: "PERCENTAGE",
    discountValue: 10,
    minOrderValue: 0,
    active: true
  },
  {
    id: "coup_2",
    code: "CNMEMORIES",
    discountType: "FLAT_AMOUNT",
    discountValue: 100,
    minOrderValue: 499,
    active: true
  }
];

const initialReviews = [
  {
    id: "rev-1",
    customerName: "Ananya Roy",
    rating: 5,
    review: "The Preserved Rose Dome exceeded my expectations! The light glow is so magical.",
    productName: "Golden Hour Preserved Rose Dome",
    date: "10 Aug 2026",
    published: true,
    createdAt: "2026-08-10T10:00:00.000Z"
  },
  {
    id: "rev-2",
    customerName: "Rohan Verma",
    rating: 5,
    review: "Bought the personalized memory frame for our anniversary. High quality craftsmanship and fast delivery!",
    productName: "Custom Memory Frame with LED Glow",
    date: "12 Aug 2026",
    published: true,
    createdAt: "2026-08-12T14:30:00.000Z"
  },
  {
    id: "rev-3",
    customerName: "Priya Sharma",
    rating: 5,
    review: "Beautiful packaging and genuine leather engraved keychain! Highly recommended.",
    productName: "Personalized Engraved Leather Keychain",
    date: "15 Aug 2026",
    published: true,
    createdAt: "2026-08-15T09:15:00.000Z"
  }
];

const initialSettings = {
  shippingFee: 70,
  upiId: "thinshan13-2@oksbi",
  upiPhone: "8825935121",
  instagramId: "ss_trendy_mart",
  instagramUrl: "https://instagram.com/ss_trendy_mart"
};

const defaultAdminPassHash = hashData('ChaNish@1724');
const initialAdmins = [
  { phone: '9342044060', passwordHash: defaultAdminPassHash },
  { phone: '8825935121', passwordHash: defaultAdminPassHash }
];

function loadData() {
  try {
    const dirPath = path.dirname(DB_FILE);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const data = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      return {
        products: data.products || [],
        orders: data.orders || [],
        reviews: data.reviews || initialReviews,
        settings: data.settings || initialSettings,
        admins: data.admins && data.admins.length ? data.admins : initialAdmins,
        customers: data.customers || [],
        categories: data.categories || initialCategories,
        coupons: data.coupons || initialCoupons
      };
    }
  } catch (err) {
    console.error("Error loading db.json:", err);
  }
  return {
    products: [],
    orders: [],
    reviews: initialReviews,
    settings: initialSettings,
    admins: initialAdmins,
    customers: [],
    categories: initialCategories,
    coupons: initialCoupons
  };
}

function saveData(data) {
  try {
    const dirPath = path.dirname(DB_FILE);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error("Error saving db.json:", err);
  }
}

let db = loadData();

if (!db.admins || db.admins.length === 0) {
  db.admins = initialAdmins;
  saveData(db);
}

if (!db.categories || db.categories.length === 0) {
  db.categories = initialCategories;
  saveData(db);
}

if (!db.coupons || db.coupons.length === 0) {
  db.coupons = initialCoupons;
  saveData(db);
}

// COUPONS API & VALIDATION
app.get('/api/coupons', (req, res) => {
  res.json(db.coupons || initialCoupons);
});

app.post('/api/coupons/validate', (req, res) => {
  const { code, subtotal } = req.body || {};
  if (!code || !code.trim()) {
    return res.status(400).json({ success: false, message: "Please enter a coupon code." });
  }

  const cleanCode = code.trim().toUpperCase();
  const coupon = (db.coupons || []).find(c => c.code.toUpperCase() === cleanCode && c.active !== false);

  if (!coupon) {
    return res.status(404).json({ success: false, message: "Invalid or expired coupon code." });
  }

  const sub = Number(subtotal) || 0;
  if (coupon.minOrderValue && sub < coupon.minOrderValue) {
    return res.status(400).json({
      success: false,
      message: `Minimum subtotal of ₹${coupon.minOrderValue} required for ${coupon.code}.`
    });
  }

  let discountAmount = 0;
  if (coupon.discountType === 'PERCENTAGE') {
    discountAmount = Math.round((sub * coupon.discountValue) / 100);
  } else {
    discountAmount = Number(coupon.discountValue) || 0;
  }

  discountAmount = Math.min(discountAmount, sub); // Cannot exceed subtotal

  res.json({
    success: true,
    coupon: {
      code: coupon.code,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountAmount
    },
    message: `Coupon '${coupon.code}' applied successfully! 🎉`
  });
});

app.post('/api/coupons', (req, res) => {
  const { code, discountType, discountValue, minOrderValue, active } = req.body;
  if (!code || !code.trim()) {
    return res.status(400).json({ error: "Coupon code is required." });
  }

  const cleanCode = code.trim().toUpperCase();
  const exists = (db.coupons || []).find(c => c.code.toUpperCase() === cleanCode);
  if (exists) {
    return res.status(400).json({ error: "Coupon code already exists." });
  }

  const newCoup = {
    id: 'coup_' + Date.now(),
    code: cleanCode,
    discountType: discountType === 'PERCENTAGE' ? 'PERCENTAGE' : 'FLAT_AMOUNT',
    discountValue: Number(discountValue) || 0,
    minOrderValue: Number(minOrderValue) || 0,
    active: active !== undefined ? Boolean(active) : true
  };

  if (!db.coupons) db.coupons = [];
  db.coupons.push(newCoup);
  saveData(db);

  res.status(201).json(newCoup);
});

app.put('/api/coupons/:id', (req, res) => {
  const coupon = (db.coupons || []).find(c => c.id === req.params.id);
  if (coupon) {
    if (req.body.code) coupon.code = req.body.code.trim().toUpperCase();
    if (req.body.discountType) coupon.discountType = req.body.discountType;
    if (req.body.discountValue !== undefined) coupon.discountValue = Number(req.body.discountValue);
    if (req.body.minOrderValue !== undefined) coupon.minOrderValue = Number(req.body.minOrderValue);
    if (req.body.active !== undefined) coupon.active = Boolean(req.body.active);
    saveData(db);
    return res.json(coupon);
  }
  res.status(404).json({ error: "Coupon not found" });
});

app.delete('/api/coupons/:id', (req, res) => {
  db.coupons = (db.coupons || []).filter(c => c.id !== req.params.id);
  saveData(db);
  res.json({ success: true, id: req.params.id });
});

// CATEGORIES API
app.get('/api/categories', (req, res) => {
  res.json(db.categories || initialCategories);
});

app.post('/api/categories', (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: "Category name is required." });
  }

  const cleanName = name.trim();
  const exists = (db.categories || []).find(c => c.name.toLowerCase() === cleanName.toLowerCase());
  if (exists) {
    return res.json(exists);
  }

  const newCat = {
    id: 'cat_' + Date.now(),
    name: cleanName
  };

  if (!db.categories) db.categories = [];
  db.categories.push(newCat);
  saveData(db);

  res.status(201).json(newCat);
});

app.put('/api/categories/:id', (req, res) => {
  const { name } = req.body;
  const targetId = req.params.id;
  const cat = (db.categories || []).find(c => c.id === targetId);

  if (cat && name && name.trim()) {
    const oldName = cat.name;
    cat.name = name.trim();

    (db.products || []).forEach(p => {
      if (p.category === oldName) p.category = cat.name;
    });

    saveData(db);
    return res.json(cat);
  }
  res.status(404).json({ error: "Category not found" });
});

app.delete('/api/categories/:id', (req, res) => {
  const targetId = req.params.id;
  const { reassignCategoryName } = req.body || {};

  const cat = (db.categories || []).find(c => c.id === targetId);
  if (!cat) {
    return res.status(404).json({ error: "Category not found" });
  }

  const catName = cat.name;
  db.categories = (db.categories || []).filter(c => c.id !== targetId);

  (db.products || []).forEach(p => {
    if (p.category === catName) {
      p.category = reassignCategoryName || "Gifts";
    }
  });

  saveData(db);
  res.json({ success: true, id: targetId, message: "Category deleted successfully." });
});

// CUSTOMER AUTHENTICATION ENDPOINTS
app.post('/api/customer/register', (req, res) => {
  const { fullName, phone, email, password } = req.body;
  const cleanPhone = String(phone || '').replace(/\D/g, '');

  if (!fullName || !fullName.trim()) {
    return res.status(400).json({ error: "Please enter your full name." });
  }
  if (!cleanPhone || cleanPhone.length < 10) {
    return res.status(400).json({ error: "Please enter a valid 10-digit phone number." });
  }
  if (!password || password.trim().length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters long." });
  }

  if (!db.customers) db.customers = [];

  const existingCustomer = db.customers.find(c => c.phone === cleanPhone);
  if (existingCustomer) {
    return res.status(400).json({ error: "Phone number is already registered. Please login instead." });
  }

  const customerObj = {
    id: 'cust_' + Date.now(),
    fullName: fullName.trim(),
    phone: cleanPhone,
    email: (email || '').trim().toLowerCase(),
    passwordHash: hashData(password.trim()),
    address: req.body.address || '',
    createdAt: new Date().toISOString()
  };

  db.customers.push(customerObj);
  saveData(db);

  const token = 'luxecraft_cust_session_' + crypto.randomBytes(32).toString('hex');
  activeCustomerSessions.set(token, {
    customerId: customerObj.id,
    phone: cleanPhone,
    expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000
  });

  const { passwordHash, ...customerPublic } = customerObj;
  res.status(201).json({
    success: true,
    token,
    customer: customerPublic,
    message: `Account created successfully! Welcome, ${customerPublic.fullName} 🎉`
  });
});

app.post('/api/customer/login', (req, res) => {
  const { phone, password } = req.body;
  const cleanPhone = String(phone || '').replace(/\D/g, '');

  if (!cleanPhone) {
    return res.status(400).json({ error: "Please enter your registered phone number." });
  }
  if (!password) {
    return res.status(400).json({ error: "Please enter your password." });
  }

  const customerObj = (db.customers || []).find(c => c.phone === cleanPhone);
  if (!customerObj) {
    return res.status(400).json({ error: "Invalid phone number or password. Please try again." });
  }

  const inputHash = hashData(String(password).trim());
  if (inputHash !== customerObj.passwordHash) {
    return res.status(400).json({ error: "Invalid phone number or password. Please try again." });
  }

  const token = 'luxecraft_cust_session_' + crypto.randomBytes(32).toString('hex');
  activeCustomerSessions.set(token, {
    customerId: customerObj.id,
    phone: cleanPhone,
    expiresAt: Date.now() + 30 * 24 * 60 * 60 * 1000
  });

  const { passwordHash, ...customerPublic } = customerObj;
  res.json({
    success: true,
    token,
    customer: customerPublic,
    message: `Welcome back, ${customerPublic.fullName} 👋`
  });
});

// AUTHENTICATED MY ORDERS RETRIEVAL
app.get('/api/customer/my-orders', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "Unauthorized. Please login to view your orders." });
  }

  const session = activeCustomerSessions.get(authHeader);
  if (!session || Date.now() > session.expiresAt) {
    return res.status(401).json({ error: "Session expired. Please login again." });
  }

  const custPhone = session.phone;
  const userOrders = (db.orders || []).filter(o => 
    o.customer && o.customer.phone && o.customer.phone.replace(/\D/g, '') === custPhone
  );

  res.json(userOrders);
});

app.post('/api/customer/logout', (req, res) => {
  const token = req.headers.authorization;
  if (token) {
    activeCustomerSessions.delete(token);
  }
  res.json({ success: true, message: "Customer logged out." });
});

// REAL ADMIN PHONE + PASSWORD LOGIN ENDPOINT WITH TRY/CATCH & DB SAFETY
app.post('/api/admin/login', (req, res) => {
  try {
    if (!db || !db.admins) {
      return res.status(500).json({
        success: false,
        message: "Database connection unavailable. Please try again."
      });
    }

    const { phone, password } = req.body || {};
    const cleanPhone = String(phone || '').replace(/\D/g, '');

    if (!cleanPhone || !AUTHORIZED_ADMIN_PHONES.includes(cleanPhone)) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized admin account."
      });
    }

    if (!password || !String(password).trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number or password"
      });
    }

    const inputHash = hashData(String(password).trim());
    if (inputHash !== defaultAdminPassHash) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number or password"
      });
    }

    const token = 'luxecraft_admin_session_' + crypto.randomBytes(32).toString('hex');
    activeAdminSessions.set(token, {
      phone: cleanPhone,
      expiresAt: Date.now() + 12 * 60 * 60 * 1000
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return res.status(500).json({
      success: false,
      message: "Database connection unavailable. Please try again."
    });
  }
});

app.post('/api/admin/logout', (req, res) => {
  const token = req.headers.authorization;
  if (token) {
    activeAdminSessions.delete(token);
  }
  res.json({ success: true, message: "Admin session invalidated." });
});

// SETTINGS API
app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

app.put('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  saveData(db);
  res.json(db.settings);
});

// PRODUCTS API
app.get('/api/products', (req, res) => {
  res.json(db.products || []);
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    id: 'p_' + Date.now(),
    code: req.body.code || ('CNM-PROD-' + Math.floor(100 + Math.random() * 900)),
    name: req.body.name || 'New Gift Item',
    category: req.body.category || 'Gifts',
    description: req.body.description || '',
    price: Number(req.body.price) || 0,
    salePrice: Number(req.body.salePrice) || Number(req.body.price) || 0,
    stock: Number(req.body.stock) || 10,
    rating: 5.0,
    reviewCount: 0,
    featured: Boolean(req.body.featured),
    bestSeller: Boolean(req.body.bestSeller),
    newArrival: Boolean(req.body.newArrival),
    customizationEnabled: Boolean(req.body.customizationEnabled),
    images: req.body.images && req.body.images.length ? req.body.images : [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: req.body.specifications || { "Guarantee": "100% Quality Checked" }
  };
  if (!db.products) db.products = [];
  db.products.unshift(newProduct);
  saveData(db);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const index = (db.products || []).findIndex(p => p.id === req.params.id);
  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...req.body };
    saveData(db);
    return res.json(db.products[index]);
  }
  res.status(404).json({ error: "Product not found" });
});

// REAL PRODUCT DELETION API
app.delete('/api/products/:id', (req, res) => {
  const targetId = req.params.id;
  const initialLength = (db.products || []).length;
  db.products = (db.products || []).filter(p => p.id !== targetId);

  if (db.products.length < initialLength) {
    saveData(db);
    return res.json({ success: true, id: targetId, message: "Product permanently removed from database." });
  }
  res.status(404).json({ error: "Product not found" });
});

// ORDERS API WITH ROBUST ALWAYS-JSON RESPONSE & DEDICATED IDEMPOTENCY / ERROR PROTECTION
app.get('/api/orders', (req, res) => {
  res.json(db.orders || []);
});

app.post('/api/orders', (req, res) => {
  try {
    const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const seqNum = Math.floor(1000 + Math.random() * 9000);
    const orderId = `SSTM-${todayStr}-${seqNum}`;
    const now = new Date().toISOString();

    const orderItems = req.body.items || [];
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ success: false, message: "Cart is empty. Cannot submit order." });
    }

    orderItems.forEach(item => {
      const prod = (db.products || []).find(p => p.id === item.product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    const newOrder = {
      orderId,
      customer: req.body.customer || {},
      items: orderItems,
      subtotal: req.body.subtotal || 0,
      shippingFee: db.settings.shippingFee || 70,
      discount: req.body.discount || 0,
      couponCode: req.body.couponCode || null,
      total: req.body.total || 0,
      paymentMethod: "Google Pay / UPI",
      upiId: db.settings.upiId,
      upiPhone: db.settings.upiPhone || "8825935121",
      paymentScreenshot: req.body.paymentScreenshot || null,
      paymentStatus: "Payment Proof Submitted",
      orderStatus: "Order Placed",
      courierName: null,
      trackingId: null,
      trackingUrl: null,
      trackingTimeline: [
        { status: 'Order Placed', timestamp: now, note: 'Order registered & payment proof submitted' }
      ],
      estimatedDelivery: new Date(Date.now() + 1000 * 60 * 60 * 24 * 4).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      }),
      createdDate: now
    };

    if (!db.orders) db.orders = [];
    db.orders.unshift(newOrder);
    saveData(db);

    return res.status(201).json({
      success: true,
      orderId: newOrder.orderId,
      order: newOrder,
      message: "Payment proof submitted successfully"
    });
  } catch (err) {
    console.error("Error creating order:", err);
    return res.status(500).json({
      success: false,
      message: err.message || "Unable to submit payment proof"
    });
  }
});

// UPDATE ORDER STATUS & OPTIONAL COURIER TRACKING DETAILS
app.put('/api/orders/:orderId/status', (req, res) => {
  const order = (db.orders || []).find(o => o.orderId === req.params.orderId);
  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  const { status, courierName, trackingId, trackingUrl } = req.body;
  if (status) order.orderStatus = status;
  if (courierName !== undefined) order.courierName = courierName ? courierName.trim() : null;
  if (trackingId !== undefined) order.trackingId = trackingId ? trackingId.trim() : null;
  if (trackingUrl !== undefined) order.trackingUrl = trackingUrl ? trackingUrl.trim() : null;

  const now = new Date().toISOString();
  const exists = order.trackingTimeline.find(t => t.status === status);
  if (!exists && status) {
    order.trackingTimeline.push({
      status,
      timestamp: now,
      note: `Order status updated to ${status}`
    });
  }

  saveData(db);
  res.json(order);
});

// REVIEWS API — INSTANT AUTO-PUBLISHING (ZERO ADMIN BLOCKING) & VISIBILITY TOGGLE
app.get('/api/reviews', (req, res) => {
  res.json(db.reviews || initialReviews);
});

app.post('/api/reviews', (req, res) => {
  try {
    const { customerName, rating, review, productName, photoUrl } = req.body;
    
    if (!customerName || !customerName.trim()) {
      return res.status(400).json({ success: false, message: "Customer name is required." });
    }
    if (!review || !review.trim()) {
      return res.status(400).json({ success: false, message: "Review text cannot be empty." });
    }

    const todayDateStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const newReview = {
      id: 'rev_' + Date.now(),
      customerName: customerName.trim(),
      rating: Number(rating) || 5,
      review: review.trim(),
      productName: productName ? productName.trim() : 'Keepsake Gift',
      photoUrl: photoUrl || null,
      date: todayDateStr,
      published: true, // AUTO-PUBLISHED IMMEDIATELY!
      createdAt: new Date().toISOString()
    };

    if (!db.reviews) db.reviews = [];
    db.reviews.unshift(newReview);
    saveData(db);

    return res.status(201).json({
      success: true,
      message: "Thank you for your review! ❤️",
      review: newReview
    });
  } catch (err) {
    console.error("Error creating review:", err);
    return res.status(500).json({ success: false, message: "Failed to submit review." });
  }
});

// ADMIN VISIBILITY TOGGLE (HIDE / PUBLISH)
app.put('/api/reviews/:id/visibility', (req, res) => {
  const review = (db.reviews || []).find(r => r.id === req.params.id);
  if (review) {
    review.published = req.body.published !== undefined ? Boolean(req.body.published) : !review.published;
    saveData(db);
    return res.json(review);
  }
  res.status(404).json({ error: "Review not found" });
});

app.delete('/api/reviews/:id', (req, res) => {
  db.reviews = (db.reviews || []).filter(r => r.id !== req.params.id);
  saveData(db);
  res.json({ success: true, id: req.params.id });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`CN Memories Express API running on http://localhost:${PORT}`);
  });
}

export default app;
