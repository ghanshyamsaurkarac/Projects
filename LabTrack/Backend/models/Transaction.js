// models/Transaction.js
const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  asset: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Asset', 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['Pending', 'Approved', 'Returned', 'Rejected'], 
    default: 'Pending' 
  },
  requestDate: { type: Date, default: Date.now },
  returnDate: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);