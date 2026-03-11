// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  countryCode: { type: String, required: true },
  mobileNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isVerified: { type: Boolean, default: false },
  
  // OTP Verification
  otp: { type: String },
  otpExpires: { type: Date },

  // Referral System
  myReferralCode: { type: String, unique: true, required: true }, 
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  
  // Wallet System
  wallet: {
    availableBalance: { type: Number, default: 0 },
    pendingBalance: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 }
  }
}, { timestamps: true });

// THIS IS THE CRITICAL LINE THAT WAS MISSING OR BROKEN:
module.exports = mongoose.model('User', userSchema);