const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
const User = require('./models/User');
const Task = require('./models/Task');
const ActivityLog = require('./models/ActivityLog');
const connectDB = async () => {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('MongoDB connected (External)');
    } else {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      await mongoose.connect(mongoUri);
      console.log('MongoDB connected (Memory Server)');
    }

    // Seed default users, tasks, and logs if db is empty
    const userCount = await User.countDocuments();
    if (userCount < 2) {
      // Clear existing dummy data if any to avoid duplicates
      await User.deleteMany({});
      await Task.deleteMany({});
      await ActivityLog.deleteMany({});

      // 1. Seed Admin
      const admin = await User.create({
        name: 'Avidus Admin',
        email: 'admin@avidusinteractive.com',
        password: 'adminpassword123',
        role: 'Admin',
        status: 'Active'
      });

      // 2. Seed Users
      const user1 = await User.create({
        name: 'John Doe',
        email: 'john.doe@avidusinteractive.com',
        password: 'userpassword123',
        role: 'User',
        status: 'Active'
      });

      const user2 = await User.create({
        name: 'Sarah Connor',
        email: 'sarah.connor@avidusinteractive.com',
        password: 'userpassword123',
        role: 'User',
        status: 'Active'
      });

      const user3 = await User.create({
        name: 'Bruce Wayne',
        email: 'bruce.wayne@avidusinteractive.com',
        password: 'userpassword123',
        role: 'User',
        status: 'Inactive'
      });

      // 3. Seed Tasks
      await Task.create([
        {
          title: 'Implement OAuth SSO Integration',
          description: 'Link Azure AD with the employee portal.',
          status: 'Pending',
          createdBy: user1._id
        },
        {
          title: 'Optimize Glassmorphism Stylesheets',
          description: 'Enhance rendering speed and backdrop blur behavior.',
          status: 'Completed',
          createdBy: user2._id
        },
        {
          title: 'Migrate DB to Atlas Dedicated Cluster',
          description: 'Ensure replica sets are configured for high availability.',
          status: 'In Progress',
          createdBy: user3._id
        }
      ]);

      // 4. Seed Activity Logs
      await ActivityLog.create([
        {
          action: 'Login',
          user: admin._id,
          details: 'Admin logged in from corporate IP'
        },
        {
          action: 'Task Creation',
          user: user1._id,
          details: 'Created task: Implement OAuth SSO Integration'
        },
        {
          action: 'Task Update',
          user: user2._id,
          details: 'Marked task "Optimize Glassmorphism Stylesheets" as Completed'
        },
        {
          action: 'Login',
          user: user3._id,
          details: 'User logged in'
        }
      ]);

      console.log('Successfully seeded rich corporate dummy data: Admin, 3 Users, 3 Tasks, and 4 Activity Logs.');
    }
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};
connectDB();

// Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
