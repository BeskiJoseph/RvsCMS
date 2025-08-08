// controllers/programmeController.js
const Programme = require('../models/Programme');

exports.createProgramme = async (req, res) => {
  try {
    const { name, code, department } = req.body;
    const exist = await Programme.findOne({ $or: [{ name }, { code }] });
    if (exist) return res.status(400).json({ message: 'Programme name or code already exists' });

    const programme = await Programme.create({ name, code, department });
    res.status(201).json(programme);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProgrammes = async (req, res) => {
  try {
    const programmes = await Programme.find().populate('department').sort({ name: 1 });
    res.json(programmes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProgramme = async (req, res) => {
  try {
    const programme = await Programme.findById(req.params.id).populate('department');
    if (!programme) return res.status(404).json({ message: 'Programme not found' });
    res.json(programme);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProgramme = async (req, res) => {
  try {
    const { name, code, department } = req.body;
    const programme = await Programme.findByIdAndUpdate(req.params.id, { name, code, department }, { new: true, runValidators: true }).populate('department');
    if (!programme) return res.status(404).json({ message: 'Programme not found' });
    res.json(programme);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProgramme = async (req, res) => {
  try {
    const programme = await Programme.findByIdAndDelete(req.params.id);
    if (!programme) return res.status(404).json({ message: 'Programme not found' });
    res.json({ message: 'Programme deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
