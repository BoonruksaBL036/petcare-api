const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Pet = require('../models/Pet');

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('serviceId', 'name price')
      .populate('userId', 'name phone')
      .populate('petId', 'petName petType breed');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('serviceId', 'name price')
      .populate('userId', 'name phone')
      .populate('petId', 'petName petType breed');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingsByUser = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId })
      .populate('serviceId', 'name price')
      .populate('userId', 'name phone')
      .populate('petId', 'petName petType breed');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBooking = async (req, res) => {
  try {
    const userId = req.user.id;
    // รองรับกรณีที่ส่ง serviceId/petId หรือ service/pet (object หรือ id)
    let finalServiceId = req.body.serviceId || (req.body.service && (typeof req.body.service === 'object' ? req.body.service._id : req.body.service));
    let finalPetId = req.body.petId || (req.body.pet && (typeof req.body.pet === 'object' ? req.body.pet._id : req.body.pet));
    // ถ้าไม่มี id ใด ๆ ให้แจ้งเตือน
    if (!finalServiceId) {
      return res.status(400).json({ message: 'กรุณาระบุ serviceId หรือ service' });
    }
    if (!finalPetId) {
      return res.status(400).json({ message: 'กรุณาระบุ petId หรือ pet' });
    }
    const booking = new Booking({ ...req.body, userId, serviceId: finalServiceId, petId: finalPetId });
    await booking.save();
    await booking.populate('serviceId', 'name price');
    await booking.populate('userId', 'name phone');
    await booking.populate('petId', 'petName petType breed');
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('serviceId', 'name price')
      .populate('userId', 'name phone')
      .populate('petId', 'petName petType breed');
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllBookings,
  getBookingById,
  getBookingsByUser,
  createBooking,
  updateBooking,
  deleteBooking
};