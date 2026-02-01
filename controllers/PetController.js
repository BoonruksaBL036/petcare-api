const Pet = require('../models/Pet');

const getAllPets = async (req, res) => {
  try {
    const pets = await Pet.find().populate('userId', 'name phone');
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPetById = async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id).populate('userId', 'name phone');
    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPetsByUser = async (req, res) => {
  try {
    // ดึง userId จาก JWT token
    const userId = req.user.id;
    const pets = await Pet.find({ userId }).populate('userId', 'name phone');
    res.json(pets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPet = async (req, res) => {
  try {
    // ดึง userId จาก JWT token
    const userId = req.user.id;
    const pet = new Pet({ ...req.body, userId });
    await pet.save();
    await pet.populate('userId', 'name phone');
    res.status(201).json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('userId', 'name phone');
    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }
    res.json(pet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findByIdAndDelete(req.params.id);
    if (!pet) {
      return res.status(404).json({ message: 'Pet not found' });
    }
    res.json({ message: 'Pet deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPets,
  getPetById,
  getPetsByUser,
  createPet,
  updatePet,
  deletePet
};