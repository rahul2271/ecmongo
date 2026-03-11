// controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

exports.registerUser = async (req, res) => {
  console.log("==========================================");
  console.log("🚀 1. REGISTRATION API HIT!");
  console.log("📦 2. Data received:", req.body);
  
  try {
    const { name, email, countryCode, mobileNumber, password, referralCode } = req.body;

    if (!name || !email || !password) {
      console.log("❌ 3. FAILED: Missing required fields!");
      return res.status(400).json({ message: 'Missing required fields' });
    }

    console.log("🔍 4. Checking if user exists...");
    const userExists = await User.findOne({ $or: [{ email }, { mobileNumber }] });
    if (userExists) {
      console.log("❌ 5. FAILED: User already exists!");
      return res.status(400).json({ message: 'User already exists' });
    }

    console.log("🔐 6. Hashing password...");
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    console.log("🎟️ 7. Generating Referral Code...");
    const myReferralCode = name.substring(0, 4).toUpperCase() + crypto.randomBytes(2).toString('hex').toUpperCase();

    let referredBy = null;
    if (referralCode) {
      const referringUser = await User.findOne({ myReferralCode: referralCode });
      if (referringUser) referredBy = referringUser._id;
    }

    console.log("📱 8. Generating OTP...");
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 10 * 60 * 1000;

    console.log("💾 9. Saving user to database...");
    const newUser = new User({
      name, email, countryCode, mobileNumber, password: hashedPassword,
      myReferralCode, referredBy, otp, otpExpires
    });
    
    await newUser.save();
    console.log("✅ 10. USER SAVED SUCCESSFULLY!");

    res.status(201).json({ 
      message: 'User registered. Please verify OTP.', 
      email: newUser.email,
      testOtp: otp 
    });

  } catch (error) {
    console.error("🔥 FATAL SERVER ERROR:", error);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Verify OTP
exports.verifyOtp = async (req, res) => {
  console.log("🔐 VERIFY OTP API HIT!");
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.isVerified) return res.status(400).json({ message: 'User already verified' });

    // Check if OTP matches and is not expired
    if (user.otp !== otp || user.otpExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Mark as verified and clear OTP
    user.isVerified = true;
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    console.log("✅ USER VERIFIED SUCCESSFULLY!");
    res.status(200).json({ message: 'Account verified successfully. You can now login.' });
  } catch (error) {
    console.error("🔥 OTP ERROR:", error);
    res.status(500).json({ message: 'Server Error during verification' });
  }
};

// Login
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'Invalid credentials' });

    if (!user.isVerified) return res.status(403).json({ message: 'Please verify your account first' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // Generate JWT Token
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(200).json({
      message: 'Login successful',
      token,
      // 🚀 FIX: Added "role: user.role" right here!
      user: { id: user._id, name: user.name, email: user.email, role: user.role, myReferralCode: user.myReferralCode, wallet: user.wallet }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};