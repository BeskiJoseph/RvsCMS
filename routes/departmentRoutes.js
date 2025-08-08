// routes/departmentRoutes.js
const express = require('express');
const { body, param } = require('express-validator');
const validate = require('../middleware/validateMiddleware');
const router = express.Router();
const deptCtrl = require('../controllers/departmentController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// Create - only SuperAdmin
router.post('/', auth, role(['SuperAdmin']), [
  body('name').notEmpty().withMessage('Name required'),
  body('code').notEmpty().withMessage('Code required')
], validate, deptCtrl.createDepartment);

// List - any authenticated
router.get('/', auth, deptCtrl.getDepartments);

// Get
router.get('/:id', auth, [
  param('id').isMongoId()
], validate, deptCtrl.getDepartment);

// Update - SuperAdmin
router.put('/:id', auth, role(['SuperAdmin']), [
  param('id').isMongoId(),
  body('name').optional().notEmpty(),
  body('code').optional().notEmpty()
], validate, deptCtrl.updateDepartment);

// Delete - SuperAdmin
router.delete('/:id', auth, role(['SuperAdmin']), [
  param('id').isMongoId()
], validate, deptCtrl.deleteDepartment);

module.exports = router;
