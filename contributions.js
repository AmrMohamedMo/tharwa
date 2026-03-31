
const mongoose = require( 'mongoose' );


// --- نموذج الاستثمارات (Investment/Contribution Model) ---
const investmentSchema = new mongoose.Schema( {
  investor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: false
  },
  amount: {
    type: Number,
    required: false
  },
  sharePercentage: {
    type: Number,
    required: false
  }, // حصة المستثمر من المشروع
  date: {
    type: Date,
    default: Date.now
  }
} );


const Investment = mongoose.model( 'Investment', investmentSchema );

module.exports = Investment;
