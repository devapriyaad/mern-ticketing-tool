import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

dotenv.config();

async function seedUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingUser = await User.findOne({
      email: 'test@example.com',
    });

    if (existingUser) {
      console.log('Test user already exists');
      return;
    }

    const passwordHash = await bcrypt.hash(
      process.env.TEST_USER_PASSWORD,
      12
    );

    await User.create({
      name: 'Test User',
      email: 'test@example.com',
      passwordHash,
    });

    console.log('Test user created!');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedUser();