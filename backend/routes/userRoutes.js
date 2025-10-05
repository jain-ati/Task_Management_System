const express = require('express');
const router = express.Router();
const { getUsers, getUser, deleteUser } = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

router.use(protect);
router.use(admin);

router.get('/', getUsers);
router.route('/:id')
  .get(getUser)
  .delete(deleteUser);

module.exports = router;