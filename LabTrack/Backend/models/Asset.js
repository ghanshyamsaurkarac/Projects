// models/Asset.js
const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true }, // e.g., 'Microcontroller', 'Laptop'
  totalStock: { type: Number, required: true, min: 0 },
  availableStock: { type: Number, required: true, min: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Asset', assetSchema);