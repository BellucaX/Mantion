const express = require('express');
const router = express.Router();

// Mock Data (Representing database models)
const hotelInfo = {
    name: "Mantion Luxury Resort & Spa",
    tagline: "Experience the Pinnacle of Luxury",
    description: "Nestled in the heart of the city, Mantion offers an unparalleled experience of elegance, comfort, and world-class service.",
    heroVideo: "/videos/hero-background.mp4",
    heroImages: [
        { id: "h1", url: "/images/hero/lobby.jpg", alt: "Grand Lobby" },
        { id: "h2", url: "/images/hero/pool.jpg", alt: "Infinity Pool" }
    ],
    contact: {
        address: "123 Sukhumvit Road, Bangkok, Thailand",
        phone: "+66 2 020 9000",
        email: "reservations@mantion.com"
    },
    amenities: [
        { id: 1, name: "Infinity Pool", icon: "pool", detail: "Overlooking the city skyline" },
        { id: 2, name: "World-class Spa", icon: "spa", detail: "Traditional Thai & Modern treatments" },
        { id: 3, name: "Fine Dining", icon: "restaurant", detail: "Michelin starred chefs" },
        { id: 4, name: "24/7 Concierge", icon: "concierge", detail: "Personalized service anytime" }
    ]
};

const roomTypes = [
    {
        id: "deluxe-king",
        name: "Deluxe King Room",
        price: 4500,
        currency: "THB",
        thumbnail: "/images/rooms/deluxe-thumb.jpg",
        hoverImage: "/images/rooms/deluxe-hover.jpg",
        features: ["King Size Bed", "City View", "Free Wi-Fi"]
    },
    {
        id: "suite-ocean",
        name: "Ocean View Suite",
        price: 8500,
        currency: "THB",
        thumbnail: "/images/rooms/suite-thumb.jpg",
        hoverImage: "/images/rooms/suite-hover.jpg",
        features: ["Ocean View", "Living Area", "Bathtub"]
    }
];

// @desc    Get Hotel Landing Page Data
// @route   GET /api/v1/landing
router.get('/landing', (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            config: {
                animationDelay: 300,
                theme: "premium-dark"
            },
            hotel: hotelInfo,
            roomTypes: roomTypes,
            promotions: [
                { id: "p1", title: "Early Bird Offer", discount: "20% OFF", validUntil: "2026-12-31", image: "/images/promo/early-bird.jpg" }
            ]
        }
    });
});

module.exports = router;
