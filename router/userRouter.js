const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');
const { verifyToken, isAdmin } = require('../middleware/authJwt.middleware.js');

//http://localhost:5000/api/v1/users/register
router.post('/register', userController.register);
//http://localhost:5000/api/v1/users/login
router.post('/login', userController.login);
//http://localhost:5000/api/v1/users
router.get('/', verifyToken, isAdmin, userController.getAllUsers);
//http://localhost:5000/api/v1/users/:id
router.get('/:id', verifyToken, userController.getUserById);
//http://localhost:5000/api/v1/users/:id
router.put('/:id', verifyToken, userController.updateUser);
//http://localhost:5000/api/v1/users/:id
router.delete('/:id', verifyToken, isAdmin, userController.deleteUser);

module.exports = router;