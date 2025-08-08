const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const departmentRoutes = require("./routes/departmentRoutes");
const programmeRoutes = require("./routes/programmeRoutes");
const complaintCategoryRoutes = require("./routes/complaintCategoryRoutes");
const authRoutes = require("./routes/authRoutes");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/master', require('./routes/master.routes'));
app.use("/api/departments", departmentRoutes);
app.use("/api/programmes", programmeRoutes);
app.use("/api/complaint-categories", complaintCategoryRoutes);
app.use("/api/auth", authRoutes);                     // ← mount before other catch-alls

// MongoDB connection
console.log('Using MONGO_URL =>', process.env.MONGO_URL);
mongoose.connect(process.env.MONGO_URL).then(() => {
  console.log('MongoDB Connected');
  app.listen(process.env.PORT || 5000, () => console.log('Server running'));
}).catch(err => console.error('DB error:', err));