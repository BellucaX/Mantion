const express = require('express');
const router = express.Router();
const { createBooking, getBookingStatus } = require('../controllers/bookings');

router.post('/', createBooking);
router.get('/:reference', getBookingStatus);

module.exports = router;
