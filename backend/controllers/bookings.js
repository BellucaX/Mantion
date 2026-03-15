const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({});
const { z } = require('zod');
const { customAlphabet } = require('nanoid');

// Create a short ID generator
const generateRef = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', 9);

// Validation Schema
const bookingSchema = z.object({
    roomId: z.string().min(1, "Room ID is required"),
    guestName: z.string().min(2, "Guest name must be at least 2 characters"),
    guestEmail: z.string().email("Invalid email address"),
    checkIn: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid check-in date" }),
    checkOut: z.string().refine((date) => !isNaN(Date.parse(date)), { message: "Invalid check-out date" })
});

// @desc    Create new booking
exports.createBooking = async (req, res) => {
    try {
        const validatedData = bookingSchema.parse(req.body);

        const result = await prisma.$transaction(async (tx) => {
            const room = await tx.roomType.findUnique({
                where: { id: validatedData.roomId }
            });

            if (!room) throw new Error('Room not found');

            const bookingReference = `MT-${generateRef()}`;
            return await tx.booking.create({
                data: {
                    booking_reference: bookingReference,
                    guestName: validatedData.guestName,
                    guestEmail: validatedData.guestEmail,
                    roomTypeId: validatedData.roomId,
                    check_in_date: new Date(validatedData.checkIn),
                    check_out_date: new Date(validatedData.checkOut),
                    total_amount: room.base_price,
                    status: "CONFIRMED"
                }
            });
        });

        res.status(201).json({ success: true, message: "Booking confirmed", data: result });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ success: false, errors: error.errors });
        }
        console.error('Booking Error:', error);
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// @desc    Get booking status
exports.getBookingStatus = async (req, res) => {
    try {
        const booking = await prisma.booking.findUnique({
            where: { booking_reference: req.params.reference }
        });
        if (!booking) return res.status(404).json({ success: false, message: "Not found" });
        res.status(200).json({ success: true, data: booking });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};
