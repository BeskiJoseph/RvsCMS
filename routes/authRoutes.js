// routes/authRoutes.js
const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validateMiddleware');
const router = express.Router();
const authController = require('../controllers/authController');

// =====================
// Register (Signup)
// =====================
router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('role').optional().isString().withMessage('Role must be a string'),
  body('phone').optional().isString().withMessage('Phone must be a string')
], validate, authController.signup);

// =====================
// Login (Signin)
// =====================
router.post('/login', [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password is required')
], validate, authController.signin);

// =====================
// Forgot Password
// =====================
router.post('/forgot-password', [
  body('email').isEmail().withMessage('Valid email required')
], validate, authController.forgotPassword);

// =====================
// Reset Password
// =====================
router.post('/reset-password', [
  body('token').notEmpty().withMessage('Reset token is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
], validate, authController.resetPassword);

module.exports = router;
