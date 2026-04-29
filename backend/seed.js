const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Candidate = require('./models/Candidate');
const Vote = require('./models/Vote');

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected!');

    // 1. Wipe existing data for a fresh start
    console.log('Clearing old data...');
    await User.deleteMany({});
    await Candidate.deleteMany({});
    await Vote.deleteMany({});

    // 2. Create an Admin User
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@votecast.com',
      password: hashedPassword,
      isAdmin: true,
      isVoted: false
    });
    console.log('✅ Admin user created! (Email: admin@votecast.com | Password: admin123)');

    // 3. Create Sample Candidates
    await Candidate.insertMany([
      { name: 'Alice Smith', party: 'Progressive Party', description: 'Focusing on education and healthcare reform.', voteCount: 0 },
      { name: 'Bob Johnson', party: 'Conservative Party', description: 'Promoting economic growth and lower taxes.', voteCount: 0 },
      { name: 'Charlie Brown', party: 'Independent', description: 'A fresh perspective outside of traditional party lines.', voteCount: 0 }
    ]);
    console.log('✅ Sample candidates created!');

    console.log('Database successfully seeded!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
