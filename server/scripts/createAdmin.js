const mongoose = require('mongoose');
require('dotenv').config();
const Admin = require('../models/Admin');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  const email = "admin@gmail.com";
  const password = "12345";

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log('Admin already exists');
    process.exit();
  }

  const admin = new Admin({ email, password });
  await admin.save();
  console.log(' Admin user created');
  process.exit();
}).catch(err => console.error('DB connection error:', err));
