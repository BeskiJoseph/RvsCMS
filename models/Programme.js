const mongoose = require('mongoose');

const programmeSchema = new mongoose.Schema({
  name: String,
  shortName: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' }
}, { timestamps: true });

module.exports = mongoose.model('Programme', programmeSchema);