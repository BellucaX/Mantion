const { v4: uuidv4 } = require('uuid');
const { z } = require('zod');
const { customAlphabet } = require('nanoid');

// Create a collision-resistant short ID generator (Alphanumeric, 9 chars)
const generateRef = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', 9);

// Validation Schema using Zod
const bookingSchema = z.object({
    roomId: z.string().min(1, "Room ID is required"),
    guestName: z.string().min(2, "Guest name must be at least 2 characters"),
    guestEmail: z.string().email("Invalid email address"),
    checkIn: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid check-in date" }),
    checkOut: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid check-out date" })
});

// @desc    Create new booking
// @route   POST /api/v1/bookings
exports.createBooking = (req, res) => {
    try {
        // Validate request body
        const validatedData = bookingSchema.parse(req.body);

        // Generate cryptographically strong reference: MT-ABC123XYZ
        const bookingReference = `MT-${generateRef()}`;

        res.status(201).json({
            success: true,
            message: "Booking successful",
            data: {
                reference: bookingReference,
                ...validatedData,
                status: "confirmed"
            }
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ 
                success: false, 
                message: "Validation Error", 
                errors: error.errors.map(e => ({ field: e.path[0], message: e.message }))
            });
        }
        res.status(500).json({ success: false, message: "Server Error" });
    }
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
