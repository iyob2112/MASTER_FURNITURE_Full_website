require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/master_furniture';
const DATA_FILE = path.join(__dirname, 'data.json');

const ProductSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  subtitle: { type: String, default: '' },
  price: { type: Number, required: true },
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
  telegram: { type: String, default: '@Masterdesign99' },
  address: { type: String, default: 'Addis Ababa, Ethiopia' },
  aboutStory: { type: String, default: 'We design and craft high quality furniture that brings elegance, comfort and style to your home and office.' }
}, { timestamps: true });

const ProductModel = mongoose.model('Product', ProductSchema);
const SettingModel = mongoose.model('Setting', SettingSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB at:', MONGODB_URI);

    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);

    // Clear and insert products
    await ProductModel.deleteMany({});
    await ProductModel.insertMany(data.products);
    console.log(`Successfully imported ${data.products.length} products into MongoDB!`);

    // Clear and insert settings
    await SettingModel.deleteMany({});
    await SettingModel.create(data.settings);
    console.log('Successfully imported website settings into MongoDB!');

    process.exit(0);
  } catch (err) {
    console.error('Seed script error:', err.message);
    process.exit(1);
  }
}

seed();
