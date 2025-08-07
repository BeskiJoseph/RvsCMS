const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,
  password: String,
  role: {
    type: String,
    enum: ['SuperAdmin', 'User', 'Networking Staff', 'Electrician', 'Plumber'],
    default: 'User'
  },
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  programme: { type: mongoose.Schema.Types.ObjectId, ref: 'Programme' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);