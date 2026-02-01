const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/BookingController');
const { verifyToken } = require('../middleware/authJwt.middleware');

//http://localhost:5000/api/v1/bookings
router.get('/', verifyToken, bookingController.getAllBookings);
//http://localhost:5000/api/v1/bookings/user/:userId
router.get('/user/:userId', verifyToken, bookingController.getBookingsByUser);
//http://localhost:5000/api/v1/bookings/:id
router.get('/:id', verifyToken, bookingController.getBookingById);
//http://localhost:5000/api/v1/bookings
router.post('/', verifyToken, bookingController.createBooking);
//http://localhost:5000/api/v1/bookings/:id
router.put('/:id', verifyToken, bookingController.updateBooking);
//http://localhost:5000/api/v1/bookings/:id
router.delete('/:id', verifyToken, bookingController.deleteBooking);

module.exports = router;