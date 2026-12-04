// routes/assets.js
const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const auth = require('../middleware/authMiddleware'); // Verifies JWT
const isAdmin = require('../middleware/roleMiddleware'); // Verifies Admin role

// @route   GET /api/assets
// @desc    Get all lab assets (Students & Admins can view)
// @access  Private (Must be logged in)
router.get('/', auth, async (req, res) => {
  try {
    // Fetch all assets from MongoDB, sorted by name
    const assets = await Asset.find().sort({ name: 1 });
    res.json(assets);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while fetching assets' });
  }
});

// @route   POST /api/assets
// @desc    Add new equipment to the lab
// @access  Private & Admin Only
router.post('/', [auth, isAdmin], async (req, res) => {
  try {
    const { name, category, totalStock } = req.body;

    // Validate input
    if (!name || !category || !totalStock) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Create the new asset. 
    // Initial availableStock is exactly equal to totalStock.
    const newAsset = new Asset({
      name,
      category,
      totalStock,
      availableStock: totalStock 
    });

    const savedAsset = await newAsset.save();
    res.status(201).json(savedAsset);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while creating asset' });
  }
});

module.exports = router;