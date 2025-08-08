const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// SuperAdmin adds Staff/User
router.post('/', auth, role(['SuperAdmin']), async (req, res) => {
  const { name, email, phone, password, role: userRole, department, programme } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    name, email, phone,
    password: hashedPassword,
    role: userRole,
    department,
    programme
  });

  await newUser.save();
  res.status(201).json({ message: 'User created successfully' });
});

module.exports = router;