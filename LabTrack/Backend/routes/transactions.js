// routes/transactions.js
const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Asset = require('../models/Asset');
const auth = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/roleMiddleware');

// @route   POST /api/transactions/request
// @desc    Student requests an asset
// @access  Private (Logged in users)
router.post('/request', auth, async (req, res) => {
  try {
    const { assetId } = req.body;
    const studentId = req.user.id; // Comes from the JWT token via auth middleware

    // 1. Check if the asset exists and is in stock
    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }
    if (asset.availableStock <= 0) {
      return res.status(400).json({ message: 'This item is currently out of stock' });
    }

    // 2. Create the transaction (Status defaults to 'Pending')
    const newTransaction = new Transaction({
      student: studentId,
      asset: assetId
    });

    await newTransaction.save();
    res.status(201).json({ message: 'Request submitted successfully', transaction: newTransaction });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error processing request' });
  }
});

// @route   GET /api/transactions
// @desc    Get transactions (Admin sees all, Student sees only theirs)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let transactions;
    
    if (req.user.role === 'admin') {
      // Admin: Fetch all transactions and JOIN student and asset details
      transactions = await Transaction.find()
        .populate('student', 'name prn email') // Only bring back name, prn, email (hide password)
        .populate('asset', 'name category'); 
    } else {
      // Student: Fetch ONLY their own transactions and JOIN asset details
      transactions = await Transaction.find({ student: req.user.id })
        .populate('asset', 'name category');
    }

    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching transactions' });
  }
});

// @route   PUT /api/transactions/approve/:id
// @desc    Admin approves a request (Decrements Stock)
// @access  Private & Admin Only
router.put('/approve/:id', [auth, isAdmin], async (req, res) => {
  try {
    const transactionId = req.params.id;

    // 1. Find the pending transaction
    const transaction = await Transaction.findById(transactionId);
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    
    if (transaction.status !== 'Pending') {
      return res.status(400).json({ message: 'Only pending requests can be approved' });
    }

    // 2. Find the requested asset
    const asset = await Asset.findById(transaction.asset);
    
    // 3. Final stock check (in case someone else got approved milliseconds before)
    if (asset.availableStock <= 0) {
      return res.status(400).json({ message: 'Item went out of stock before approval' });
    }

    // 4. Update both documents
    transaction.status = 'Approved';
    asset.availableStock -= 1; // Decrement stock

    await transaction.save();
    await asset.save();

    res.json({ message: 'Request approved', transaction });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error approving request' });
  }
});

// @route   PUT /api/transactions/return/:id
// @desc    Admin marks an asset as returned (Increments Stock)
// @access  Private & Admin Only
router.put('/return/:id', [auth, isAdmin], async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    
    if (!transaction || transaction.status !== 'Approved') {
      return res.status(400).json({ message: 'Invalid transaction or not currently checked out' });
    }

    const asset = await Asset.findById(transaction.asset);

    // Update transaction status and restock the item
    transaction.status = 'Returned';
    transaction.returnDate = Date.now();
    asset.availableStock += 1;

    await transaction.save();
    await asset.save();

    res.json({ message: 'Asset returned to inventory', transaction });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error processing return' });
  }
});

module.exports = router;