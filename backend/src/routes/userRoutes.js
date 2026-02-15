const express = require('express');
const router = express.Router();
const { getUsers, createUser, login, updateUser, deleteUser } = require('../controllers/userController');

router.route('/')
    .get(getUsers)
    .post(createUser);

router.route('/:id')
    .put(updateUser)
    .delete(deleteUser);

router.post('/login', login);

module.exports = router;
