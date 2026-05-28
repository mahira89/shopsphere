const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/database');
require('dotenv').config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@shopsphere.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user'
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'user'
  },
  {
    name: 'Mike Johnson',
    email: 'mike@example.com',
    password: 'password123',
    role: 'user'
  }
];

const importUsers = async () => {
  try {
    await connectDB();
    await User.deleteMany();
    console.log('✅ Existing users deleted');
    await User.insertMany(users);
    console.log(`✅ ${users.length} users created successfully`);
    console.log('\n📧 User Accounts:');
    users.forEach(user => {
      console.log(`   ${user.email} (${user.role}) - Password: ${user.password}`);
    });
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

importUsers();
