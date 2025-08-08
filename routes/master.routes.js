const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

const Department = require('../models/Department');
const Programme = require('../models/Programme');
const Block = require('../models/Block');
const Room = require('../models/Room');

// Add Department
router.post('/departments', auth, role(['SuperAdmin']), async (req, res) => {
  const { name, shortName } = req.body;
  const department = new Department({ name, shortName });
  await department.save();
  res.status(201).json(department);
});

// List Departments
router.get('/departments', auth, role(['SuperAdmin']), async (req, res) => {
  const departments = await Department.find();
  res.json(departments);
});

// Add Programme
router.post('/programmes', auth, role(['SuperAdmin']), async (req, res) => {
  const { name, shortName, department } = req.body;
  const programme = new Programme({ name, shortName, department });
  await programme.save();
  res.status(201).json(programme);
});

// List Programmes
router.get('/programmes', auth, role(['SuperAdmin']), async (req, res) => {
  const programmes = await Programme.find().populate('department');
  res.json(programmes);
});

// Add Block
router.post('/blocks', auth, role(['SuperAdmin']), async (req, res) => {
  const { name, department, programme } = req.body;
  const block = new Block({ name, department, programme });
  await block.save();
  res.status(201).json(block);
});

// List Blocks
router.get('/blocks', auth, role(['SuperAdmin']), async (req, res) => {
  const blocks = await Block.find().populate('department programme');
  res.json(blocks);
});

// Add Room
router.post('/rooms', auth, role(['SuperAdmin']), async (req, res) => {
  const { roomNumber, department, programme, block } = req.body;
  const room = new Room({ roomNumber, department, programme, block });
  await room.save();
  res.status(201).json(room);
});

// List Rooms
router.get('/rooms', auth, role(['SuperAdmin']), async (req, res) => {
  const rooms = await Room.find().populate('department programme block');
  res.json(rooms);
});

module.exports = router;