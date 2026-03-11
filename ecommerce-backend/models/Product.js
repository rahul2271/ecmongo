// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    seoTitle: { type: String },
  seoDescription: { type: String },
  seoKeywords: { type: String }, // Store as "phone, smartphone, electronics"
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discountPrice: { type: Number },
  category: { type: String, required: true },
  brand: { type: String, required: true, default: 'Generic' }, // 🚀 ADD THIS LINE
  stock: { type: Number, required: true, default: 10 },
  
  // 🚀 NEW: Advanced Gadget Fields
  images: [{ type: String }], // Can be PC Upload URL or Web URL
  banners: [{ type: String }], // Wide banners for the product page
  features: [{ type: String }], // Array of strings e.g. ["200MP Camera", "Titanium Body"]
  specs: [
    { name: String, value: String } // e.g. { name: "RAM", value: "12GB" }
  ],
  
  isBestSeller: { type: Boolean, default: false },
  ratings: { type: Number, default: 0 },
  numOfReviews: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);