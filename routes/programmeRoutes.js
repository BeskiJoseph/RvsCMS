// routes/programmeRoutes.js
const express = require('express');
const { body, param } = require('express-validator');
const validate = require('../middleware/validateMiddleware');
const router = express.Router();
const progCtrl = require('../controllers/programmeController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

router.post('/', auth, role(['SuperAdmin']), [
  body('name').notEmpty(),
  body('code').notEmpty(),
  body('department').isMongoId().withMessage('Valid department id required')
], validate, progCtrl.createProgramme);

router.get('/', auth, progCtrl.getProgrammes);

router.get('/:id', auth, [param('id').isMongoId()], validate, progCtrl.getProgramme);

router.put('/:id', auth, role(['SuperAdmin']), [
  param('id').isMongoId(),
  body('name').optional().notEmpty(),
  body('code').optional().notEmpty(),
  body('department').optional().isMongoId()
], validate, progCtrl.updateProgramme);

router.delete('/:id', auth, role(['SuperAdmin']), [param('id').isMongoId()], validate, progCtrl.deleteProgramme);

module.exports = router;
