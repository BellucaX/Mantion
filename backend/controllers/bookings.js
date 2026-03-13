const { v4: uuidv4 } = require('uuid'); // Need to install uuid or use a simple random string

// @desc    Create new booking
// @route   POST /api/v1/bookings
exports.createBooking = (req, res) => {
    const { roomId, guestName, guestEmail, checkIn, checkOut } = req.body;

    if (!roomId || !guestName || !guestEmail) {
        return res.status(400).json({ success: false, message: "Please provide all required fields" });
    }

    const bookingReference = `MT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    res.status(201).json({
        success: true,
        message: "Booking successful",
        data: {
            reference: bookingReference,
            guestName,
            roomId,
            checkIn,
            checkOut,
            status: "confirmed"
        }
    });
};

// @desc    Get booking status
// @route   GET /api/v1/bookings/:reference
exports.getBookingStatus = (req, res) => {
    // In real app, search DB. Here we return a mock success.
    res.status(200).json({
        success: true,
        data: {
            reference: req.params.reference,
            status: "confirmed",
            payment: "pending"
        }
    });
};
