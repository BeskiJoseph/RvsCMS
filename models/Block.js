const mongoose = require('mongoose');

const blockSchema = new mongoose.Schema({
  name: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  programme: { type: mongoose.Schema.Types.ObjectId, ref: 'Programme' }
}, { timestamps: true });

module.exports = mongoose.model('Block', blockSchema);