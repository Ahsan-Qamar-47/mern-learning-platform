import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Course from './models/Course.js';
import connectDB from './config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Course.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    const createdUsers = await User.insertMany([
      { name: 'Admin User', email: 'admin@example.com', password, role: 'admin' },
      { name: 'John Instructor', email: 'instructor@example.com', password, role: 'instructor' },
      { name: 'Jane Student', email: 'student@example.com', password, role: 'student' }
    ]);

    const instructorId = createdUsers[1]._id;

    await Course.insertMany([
      {
        title: 'Complete MERN Stack Guide',
        description: 'Learn MongoDB, Express, React and Node.js from scratch. Build a full-stack e-commerce application.',
        instructor: instructorId,
        category: 'Web Development',
        price: 49.99,
        duration: '24 hours',
        students: []
      },
      {
        title: 'Advanced React Patterns',
        description: 'Master advanced React concepts including Context, custom Hooks, and performance optimization.',
        instructor: instructorId,
        category: 'Frontend',
        price: 39.99,
        duration: '12 hours',
        students: []
      },
      {
        title: 'Node.js API Masterclass',
        description: 'Build scalable and secure RESTful APIs with Node.js, Express, and MongoDB. Includes authentication.',
        instructor: instructorId,
        category: 'Backend',
        price: 44.99,
        duration: '18 hours',
        students: []
      }
    ]);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
