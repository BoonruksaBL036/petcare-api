const express = require('express');
const router = express.Router();
const petController = require('../controllers/PetController');
const { verifyToken } = require('../middleware/authJwt.middleware');

//http://localhost:5000/api/v1/pets
router.get('/', verifyToken, petController.getAllPets);
//http://localhost:5000/api/v1/pets/user/:userId
router.get('/user/:userId', verifyToken, petController.getPetsByUser);
//http://localhost:5000/api/v1/pets/:id
router.get('/:id', verifyToken, petController.getPetById);
//http://localhost:5000/api/v1/pets
router.post('/', verifyToken, petController.createPet);
//http://localhost:5000/api/v1/pets/:id
router.put('/:id', verifyToken, petController.updatePet);
//http://localhost:5000/api/v1/pets/:id
router.delete('/:id', verifyToken, petController.deletePet);

module.exports = router;