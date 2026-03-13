const express = require('express');
const router = express.Router();

// Mock Data (Representing database models)
const hotelInfo = {
    name: "Mantion Luxury Resort & Spa",
    tagline: "Experience the Pinnacle of Luxury",
    description: "Nestled in the heart of the city, Mantion offers an unparalleled experience of elegance, comfort, and world-class service.",
    contact: {
        address: "123 Sukhumvit Road, Bangkok, Thailand",
        phone: "+66 2 020 9000",
        email: "reservations@mantion.com"
    },
    amenities: [
        { id: 1, name: "Infinity Pool", icon: "pool" },
        { id: 2, name: "World-class Spa", icon: "spa" },
        { id: 3, name: "Fine Dining", icon: "restaurant" },
        { id: 4, name: "24/7 Concierge", icon: "concierge" }
    ]
};

const roomTypes = [
    {
        id: "deluxe-king",
        name: "Deluxe King Room",
        price: 4500,
        currency: "THB",
        image: "/images/rooms/deluxe.jpg",
        features: ["King Size Bed", "City View", "Free Wi-Fi"]
    },
    {
        id: "suite-ocean",
        name: "Ocean View Suite",
        price: 8500,
        currency: "THB",
        image: "/images/rooms/suite.jpg",
        features: ["Ocean View", "Living Area", "Bathtub"]
    }
];

// @desc    Get Hotel Landing Page Data
// @route   GET /api/v1/landing
router.get('/landing', (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            hotel: hotelInfo,
            roomTypes: roomTypes,
            promotions: [
                { title: "Early Bird Offer", discount: "20% OFF", validUntil: "2026-12-31" }
            ]
        }
    });
});

module.exports = router;
