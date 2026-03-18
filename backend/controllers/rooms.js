// Mock Data for Rooms
const rooms = [
    {
        id: "rm-001",
        name: "Deluxe King Room",
        type: "Deluxe",
        price: 4500,
        capacity: 2,
        description: "A spacious room with a king-size bed and city view.",
        amenities: ["Free Wi-Fi", "Mini Bar", "Air Conditioning", "Bathtub"],
        images: ["/images/rooms/deluxe-1.jpg", "/images/rooms/deluxe-2.jpg"]
    },
    {
        id: "rm-002",
        name: "Ocean View Suite",
        type: "Suite",
        price: 8500,
        capacity: 2,
        description: "Elegant suite featuring a stunning view of the ocean.",
        amenities: ["Free Wi-Fi", "Private Balcony", "Jacuzzi", "Coffee Machine"],
        images: ["/images/rooms/suite-1.jpg", "/images/rooms/suite-2.jpg"]
    },
    {
        id: "rm-003",
        name: "Family Garden Villa",
        type: "Villa",
        price: 12000,
        capacity: 4,
        description: "Private villa surrounded by tropical gardens, perfect for families.",
        amenities: ["Private Pool", "Kitchenette", "Garden View", "Free Parking"],
        images: ["/images/rooms/villa-1.jpg"]
    }
];

// @desc    Get all room types
// @route   GET /api/v1/rooms
exports.getRooms = (req, res) => {
    res.status(200).json({
        success: true,
        count: rooms.length,
        data: rooms
    });
};

// @desc    Get single room detail
// @route   GET /api/v1/rooms/:id
exports.getRoom = (req, res) => {
    const room = rooms.find(r => r.id === req.params.id);
    if (!room) {
        return res.status(404).json({ success: false, message: "Room not found" });
    }
    res.status(200).json({ success: true, data: room });
};

// @desc    Search rooms by date and capacity
// @route   GET /api/v1/rooms/search
exports.searchRooms = (req, res) => {
    const { checkIn, checkOut, guests } = req.query;
    
    // Logic simulation: filter by capacity
    let availableRooms = rooms;
    if (guests) {
        availableRooms = rooms.filter(r => r.capacity >= parseInt(guests));
    }

    res.status(200).json({
        success: true,
        searchParams: { checkIn, checkOut, guests },
        data: availableRooms
    });
};
