require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/master_furniture';

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'data.json');
const UPLOAD_DIR = path.join(__dirname, '../fron_end/public/images/uploads');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Multer storage setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'product-' + uniqueSuffix + ext);
  }
});
const upload = multer({ storage });

// --- MONGOOSE SCHEMAS & MODELS ---
const ProductSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  subtitle: { type: String, default: '' },
  price: { type: Number, default: 0 },
  originalPrice: { type: Number },
  rating: { type: Number, default: 4.9 },
  reviewsCount: { type: Number, default: 12 },
  image: { type: String, required: true },
  gallery: [{ type: String }],
  tags: [{ type: String }],
  materials: [{ type: String }],
  description: { type: String, default: '' },
  dimensions: { type: String, default: 'Standard Dimensions' },
  inStock: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  badge: { type: String, default: '' }
}, { timestamps: true });

const SettingSchema = new mongoose.Schema({
  sloganEn: { type: String, default: 'WE PRIORITIZE YOUR COMFORT !' },
  sloganAm: { type: String, default: 'ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !' },
  phone: { type: String, default: '0911069599' },
  email: { type: String, default: 'info@masterfurniture.com' },
  telegram: { type: String, default: '@masterfurniture' },
  address: { type: String, default: 'Addis Ababa, Ethiopia' },
  aboutStory: { type: String, default: 'High quality custom furniture for home and office. Built in Addis Ababa with free delivery.' },
  
  // Dynamic Section Titles
  heroTitle: { type: String, default: 'WE PRIORITIZE YOUR COMFORT !' },
  heroSubtitle: { type: String, default: 'ለእርስዎ ምቾት ቅድሚያ እንሰጣለን !' },
  whyChooseTitle: { type: String, default: 'Why Choose Master Furniture?' },
  whyChooseSubtitle: { type: String, default: 'Durable, expert craftsmanship, customer focused, and free delivery.' },
  catalogTitle: { type: String, default: 'Furniture Catalog & Partitions' },
  catalogSubtitle: { type: String, default: 'Explore custom office & home furniture partitions.' },
  portfolioTitle: { type: String, default: 'Featured Portfolio & Client Projects' },
  processTitle: { type: String, default: 'From Raw Timber to Executive Masterpiece' },
  leadershipTitle: { type: String, default: 'Meet Our Atelier Leadership' },
  trustTitle: { type: String, default: 'Trusted by Leaders Across Ethiopia' },
  faqTitle: { type: String, default: 'Client Inquiries & Answers' },
  newsTitle: { type: String, default: 'Latest News & Architectural Trends' },
  contactTitle: { type: String, default: "Let's Talk Furniture" }
}, { timestamps: true });

const ProductModel = mongoose.model('Product', ProductSchema);
const SettingModel = mongoose.model('Setting', SettingSchema);

let isMongoConnected = false;

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(async () => {
    isMongoConnected = true;
    console.log(`Connected to MongoDB Database successfully at: ${MONGODB_URI}`);
    await seedDatabase();
  })
  .catch((err) => {
    console.warn(`MongoDB Connection Warning: ${err.message}. Operating in JSON fallback mode.`);
  });

// Seed Database from data.json ONLY IF MONGODB IS EMPTY
async function seedDatabase() {
  try {
    const productCount = await ProductModel.countDocuments();
    if (productCount === 0 && fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const data = JSON.parse(raw);
      if (data.products && data.products.length > 0) {
        await ProductModel.insertMany(data.products);
        console.log(`Seeded ${data.products.length} products into MongoDB!`);
      }

      const settingCount = await SettingModel.countDocuments();
      if (settingCount === 0 && data.settings) {
        await SettingModel.create(data.settings);
        console.log('Seeded website settings into MongoDB!');
      }
    } else {
      console.log(`MongoDB already contains ${productCount} products. Skipping re-seed.`);
    }
  } catch (err) {
    console.error('Error seeding MongoDB database:', err.message);
  }
}

// Fallback JSON helpers
function readJsonData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { products: [], settings: {} };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}
function writeJsonData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// --- REST API ENDPOINTS ---

// Admin Login
app.post(['/api/admin/login', '/api/auth/login'], (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && (password === 'admin123' || password === 'masterfurniture2026')) {
    return res.json({ success: true, token: 'master-furniture-admin-token-2026', user: { username: 'admin', role: 'administrator' } });
  }
  return res.status(401).json({ success: false, error: 'Invalid admin username or password', message: 'Invalid admin username or password' });
});

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    if (isMongoConnected) {
      const products = await ProductModel.find().sort({ createdAt: -1 });
      return res.json(products);
    } else {
      const data = readJsonData();
      return res.json(data.products || []);
    }
  } catch (err) {
    const data = readJsonData();
    res.json(data.products || []);
  }
});

// POST new product
app.post('/api/products', async (req, res) => {
  const newProductData = {
    id: 'mf-' + Date.now(),
    name: req.body.name || 'New Furniture Piece',
    category: req.body.category || 'Standard Office Tables',
    subtitle: req.body.subtitle || '',
    price: req.body.price || 0,
    originalPrice: req.body.originalPrice,
    rating: req.body.rating || 4.9,
    reviewsCount: req.body.reviewsCount || 12,
    image: req.body.image || '/images/mesterimage/photo_11_2026-08-25_17-40-51.jpg',
    gallery: req.body.gallery || [],
    tags: req.body.tags || ['Master Built'],
    materials: req.body.materials || ['Kiln-Dried Hardwood'],
    description: req.body.description || '',
    dimensions: req.body.dimensions || 'Standard Dimensions',
    inStock: req.body.inStock !== false,
    featured: req.body.featured || false,
    badge: req.body.badge || ''
  };

  try {
    const fileData = readJsonData();
    fileData.products.unshift(newProductData);
    writeJsonData(fileData);

    if (isMongoConnected) {
      const created = await ProductModel.create(newProductData);
      return res.status(201).json({ success: true, product: created });
    } else {
      return res.status(201).json({ success: true, product: newProductData });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT update product
app.put('/api/products/:id', async (req, res) => {
  const productId = req.params.id;

  try {
    const fileData = readJsonData();
    const idx = fileData.products.findIndex(p => p.id === productId);
    if (idx !== -1) {
      fileData.products[idx] = { ...fileData.products[idx], ...req.body };
      writeJsonData(fileData);
    }

    if (isMongoConnected) {
      const updated = await ProductModel.findOneAndUpdate(
        { id: productId },
        { $set: req.body },
        { new: true }
      );
      if (!updated) return res.status(404).json({ success: false, message: 'Product not found in database' });
      return res.json({ success: true, product: updated });
    } else {
      if (idx === -1) return res.status(404).json({ success: false, message: 'Product not found' });
      return res.json({ success: true, product: fileData.products[idx] });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE product
app.delete('/api/products/:id', async (req, res) => {
  const productId = req.params.id;

  try {
    const fileData = readJsonData();
    fileData.products = fileData.products.filter(p => p.id !== productId);
    writeJsonData(fileData);

    if (isMongoConnected) {
      const deleted = await ProductModel.findOneAndDelete({ id: productId });
      if (!deleted) return res.status(404).json({ success: false, message: 'Product not found' });
      return res.json({ success: true, message: 'Product deleted successfully' });
    } else {
      return res.json({ success: true, message: 'Product deleted successfully' });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET website settings
app.get('/api/settings', async (req, res) => {
  try {
    if (isMongoConnected) {
      const settings = await SettingModel.findOne();
      return res.json(settings || {});
    } else {
      const data = readJsonData();
      return res.json(data.settings || {});
    }
  } catch (err) {
    const data = readJsonData();
    res.json(data.settings || {});
  }
});

// PUT update website settings
app.put('/api/settings', async (req, res) => {
  try {
    if (isMongoConnected) {
      const updated = await SettingModel.findOneAndUpdate(
        {},
        { $set: req.body },
        { new: true, upsert: true }
      );
      return res.json({ success: true, settings: updated });
    } else {
      const data = readJsonData();
      data.settings = { ...data.settings, ...req.body };
      writeJsonData(data);
      return res.json({ success: true, settings: data.settings });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Image Upload Endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }
  const imageUrl = `/images/uploads/${req.file.filename}`;
  res.json({ success: true, url: imageUrl, imageUrl });
});

app.listen(PORT, () => {
  console.log(`Master Furniture MongoDB Backend API running on http://localhost:${PORT}`);
});
