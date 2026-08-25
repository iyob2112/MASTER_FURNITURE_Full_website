require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const mysql = require('mysql2/promise');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5001;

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

// --- DATABASE STATE TRACKING ---
let mysqlPool = null;
let isMysqlConnected = false;
let isMongoConnected = false;

// --- cPanel MySQL CONNECTION & INITIALIZATION ---
async function initMySQL() {
  const host = process.env.DB_HOST || 'localhost';
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_NAME || 'master_furniture';
  const port = process.env.DB_PORT || 3306;

  if (!user) {
    console.log('No DB_USER provided in environment. Bypassing MySQL connection.');
    return;
  }

  try {
    mysqlPool = mysql.createPool({
      host,
      user,
      password,
      database,
      port,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    const connection = await mysqlPool.getConnection();
    console.log(`Connected to cPanel MySQL Database successfully: [${database}@${host}]`);
    connection.release();
    isMysqlConnected = true;

    // Create Tables if not exist
    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id VARCHAR(100) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(100) NOT NULL,
        subtitle TEXT,
        price DECIMAL(10,2) DEFAULT 0,
        originalPrice DECIMAL(10,2),
        rating DECIMAL(3,2) DEFAULT 4.90,
        reviewsCount INT DEFAULT 12,
        image VARCHAR(500) NOT NULL,
        gallery TEXT,
        tags TEXT,
        materials TEXT,
        description TEXT,
        dimensions VARCHAR(255) DEFAULT 'Standard Dimensions',
        inStock TINYINT(1) DEFAULT 1,
        featured TINYINT(1) DEFAULT 0,
        badge VARCHAR(100) DEFAULT '',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS settings (
        id INT AUTO_INCREMENT PRIMARY KEY,
        sloganEn VARCHAR(255),
        sloganAm VARCHAR(255),
        phone VARCHAR(50),
        email VARCHAR(100),
        telegram VARCHAR(100),
        address VARCHAR(255),
        aboutStory TEXT,
        heroTitle VARCHAR(255),
        heroSubtitle VARCHAR(255),
        whyChooseTitle VARCHAR(255),
        whyChooseSubtitle VARCHAR(255),
        catalogTitle VARCHAR(255),
        catalogSubtitle VARCHAR(255),
        portfolioTitle VARCHAR(255),
        processTitle VARCHAR(255),
        leadershipTitle VARCHAR(255),
        trustTitle VARCHAR(255),
        faqTitle VARCHAR(255),
        newsTitle VARCHAR(255),
        contactTitle VARCHAR(255),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Auto-seed MySQL from data.json if empty
    const [rows] = await mysqlPool.query('SELECT COUNT(*) as count FROM products');
    if (rows[0].count === 0 && fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const data = JSON.parse(raw);
      if (data.products && data.products.length > 0) {
        for (const p of data.products) {
          await mysqlPool.query(
            `INSERT INTO products (id, name, category, subtitle, price, originalPrice, rating, reviewsCount, image, gallery, tags, materials, description, dimensions, inStock, featured, badge)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              p.id, p.name, p.category, p.subtitle || '', p.price || 0, p.originalPrice || null,
              p.rating || 4.9, p.reviewsCount || 12, p.image, JSON.stringify(p.gallery || []),
              JSON.stringify(p.tags || []), JSON.stringify(p.materials || []), p.description || '',
              p.dimensions || 'Standard Dimensions', p.inStock ? 1 : 0, p.featured ? 1 : 0, p.badge || ''
            ]
          );
        }
        console.log(`Seeded ${data.products.length} products into MySQL!`);
      }

      const [settingRows] = await mysqlPool.query('SELECT COUNT(*) as count FROM settings');
      if (settingRows[0].count === 0 && data.settings) {
        const s = data.settings;
        await mysqlPool.query(
          `INSERT INTO settings (sloganEn, sloganAm, phone, email, telegram, address, aboutStory, heroTitle, heroSubtitle, whyChooseTitle, whyChooseSubtitle, catalogTitle, catalogSubtitle, portfolioTitle, processTitle, leadershipTitle, trustTitle, faqTitle, newsTitle, contactTitle)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            s.sloganEn || '', s.sloganAm || '', s.phone || '', s.email || '', s.telegram || '',
            s.address || '', s.aboutStory || '', s.heroTitle || '', s.heroSubtitle || '',
            s.whyChooseTitle || '', s.whyChooseSubtitle || '', s.catalogTitle || '',
            s.catalogSubtitle || '', s.portfolioTitle || '', s.processTitle || '',
            s.leadershipTitle || '', s.trustTitle || '', s.faqTitle || '', s.newsTitle || '', s.contactTitle || ''
          ]
        );
        console.log('Seeded settings into MySQL!');
      }
    }
  } catch (err) {
    console.warn(`cPanel MySQL Connection Note: ${err.message}. Operating in JSON fallback mode.`);
    isMysqlConnected = false;
  }
}

// Initialize MySQL Connection
initMySQL();

// --- MONGOOSE SETUP (OPTIONAL SECONDARY) ---
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      isMongoConnected = true;
      console.log('Connected to MongoDB successfully.');
    })
    .catch((err) => {
      console.warn(`MongoDB Note: ${err.message}`);
    });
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

// Format MySQL product row to match API interface
function formatProductRow(row) {
  return {
    ...row,
    price: Number(row.price || 0),
    rating: Number(row.rating || 4.9),
    reviewsCount: Number(row.reviewsCount || 12),
    inStock: Boolean(row.inStock),
    featured: Boolean(row.featured),
    gallery: typeof row.gallery === 'string' ? JSON.parse(row.gallery || '[]') : (row.gallery || []),
    tags: typeof row.tags === 'string' ? JSON.parse(row.tags || '[]') : (row.tags || []),
    materials: typeof row.materials === 'string' ? JSON.parse(row.materials || '[]') : (row.materials || [])
  };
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
    if (isMysqlConnected) {
      const [rows] = await mysqlPool.query('SELECT * FROM products ORDER BY createdAt DESC');
      return res.json(rows.map(formatProductRow));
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
    originalPrice: req.body.originalPrice || null,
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

    if (isMysqlConnected) {
      await mysqlPool.query(
        `INSERT INTO products (id, name, category, subtitle, price, originalPrice, rating, reviewsCount, image, gallery, tags, materials, description, dimensions, inStock, featured, badge)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newProductData.id, newProductData.name, newProductData.category, newProductData.subtitle,
          newProductData.price, newProductData.originalPrice, newProductData.rating, newProductData.reviewsCount,
          newProductData.image, JSON.stringify(newProductData.gallery), JSON.stringify(newProductData.tags),
          JSON.stringify(newProductData.materials), newProductData.description, newProductData.dimensions,
          newProductData.inStock ? 1 : 0, newProductData.featured ? 1 : 0, newProductData.badge
        ]
      );
    }
    return res.status(201).json({ success: true, product: newProductData });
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

    if (isMysqlConnected) {
      const updates = [];
      const values = [];
      for (const [key, val] of Object.entries(req.body)) {
        if (key === 'id') continue;
        if (Array.isArray(val)) {
          updates.push(`${key} = ?`);
          values.push(JSON.stringify(val));
        } else if (typeof val === 'boolean') {
          updates.push(`${key} = ?`);
          values.push(val ? 1 : 0);
        } else {
          updates.push(`${key} = ?`);
          values.push(val);
        }
      }
      if (updates.length > 0) {
        values.push(productId);
        await mysqlPool.query(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`, values);
      }
    }
    return res.json({ success: true, message: 'Product updated successfully' });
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

    if (isMysqlConnected) {
      await mysqlPool.query('DELETE FROM products WHERE id = ?', [productId]);
    }
    return res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET website settings
app.get('/api/settings', async (req, res) => {
  try {
    if (isMysqlConnected) {
      const [rows] = await mysqlPool.query('SELECT * FROM settings ORDER BY id DESC LIMIT 1');
      if (rows.length > 0) return res.json(rows[0]);
    }
    const data = readJsonData();
    return res.json(data.settings || {});
  } catch (err) {
    const data = readJsonData();
    res.json(data.settings || {});
  }
});

// PUT update website settings
app.put('/api/settings', async (req, res) => {
  try {
    const data = readJsonData();
    data.settings = { ...data.settings, ...req.body };
    writeJsonData(data);

    if (isMysqlConnected) {
      const [rows] = await mysqlPool.query('SELECT id FROM settings ORDER BY id DESC LIMIT 1');
      if (rows.length > 0) {
        const updates = [];
        const values = [];
        for (const [key, val] of Object.entries(req.body)) {
          updates.push(`${key} = ?`);
          values.push(val);
        }
        if (updates.length > 0) {
          values.push(rows[0].id);
          await mysqlPool.query(`UPDATE settings SET ${updates.join(', ')} WHERE id = ?`, values);
        }
      } else {
        const keys = Object.keys(req.body);
        const placeholders = keys.map(() => '?').join(', ');
        const values = Object.values(req.body);
        await mysqlPool.query(`INSERT INTO settings (${keys.join(', ')}) VALUES (${placeholders})`, values);
      }
    }
    return res.json({ success: true, settings: data.settings });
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
  console.log(`Master Furniture cPanel MySQL Backend API running on http://localhost:${PORT}`);
});
