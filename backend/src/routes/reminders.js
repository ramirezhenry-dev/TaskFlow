const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { getReminders, createReminder, updateReminder, deleteReminder } = require('../controllers/remindersController');

router.get('/', verifyToken, getReminders);
router.post('/', verifyToken, createReminder);
router.put('/:id', verifyToken, updateReminder);
router.delete('/:id', verifyToken, deleteReminder);

module.exports = router;
