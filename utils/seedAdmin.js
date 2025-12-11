require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');

const seed = async () => {
  try {
    await connectDB();
    const existing = await User.findOne({ email: 'admin@company.com' });
    if (existing) {
      console.log('Admin already exists');
      process.exit(0);
    }
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('Admin@123', salt);
    await User.create({ name: 'Super Admin', email: 'admin@company.com', password: hash, role: 'superadmin' });
    console.log('Super admin created: admin@company.com / Admin@123');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
};

seed();
