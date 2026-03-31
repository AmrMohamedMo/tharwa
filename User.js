

const mongoose = require( 'mongoose' );


// --- نموذج المستخدم الصلاحيات (User & Role Management) ---
const userSchema = new mongoose.Schema( {
  username: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true,
    min: 5
  },
  email: {
    type: String,
    unique: true,
    required: true
  },
  role: {
    type: String,
    enum: [ 'investor', 'entity', 'admin' ],
    default: 'investor'
  },
  wallet: {
    balance: {
      type: Number,
      default: 0
    },
    investedAmount: {
      type: Number,
      default: 0
    },
    totalReturns: {
      type: Number,
      default: 0
    }
  },
  savedProjects: [ {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project'
  } ]
}, { timestamps: true } );



const User = mongoose.model( 'User', userSchema );

module.exports = User;
