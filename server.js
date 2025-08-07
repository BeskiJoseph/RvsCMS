const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/master', require('./routes/master.routes'));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL).then(() => {
  console.log('MongoDB Connected');
  app.listen(process.env.PORT || 5000, () => console.log('Server running'));
}).catch(err => console.error('DB error:', err));