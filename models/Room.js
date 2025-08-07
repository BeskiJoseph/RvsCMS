const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  programme: { type: mongoose.Schema.Types.ObjectId, ref: 'Programme' },
  block: { type: mongoose.Schema.Types.ObjectId, ref: 'Block' }
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);