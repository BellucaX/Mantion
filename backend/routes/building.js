const express = require('express');
const router = express.Router();

// ข้อมูลจำลองชั้นและห้องแบบคลีนๆ (ทุกห้องว่าง)
router.get('/', (req, res) => {
    const buildingData = [
        {
            floor: 5,
            name: "Penthouse",
            rooms: [
                { id: "501", status: "AVAILABLE" },
                { id: "502", status: "AVAILABLE" }
            ]
        },
        {
            floor: 4,
            name: "Executive",
            rooms: [
                { id: "401", status: "AVAILABLE" },
                { id: "402", status: "AVAILABLE" },
                { id: "403", status: "AVAILABLE" }
            ]
        },
        {
            floor: 3,
            name: "Superior",
            rooms: [
                { id: "301", status: "AVAILABLE" },
                { id: "302", status: "AVAILABLE" },
                { id: "303", status: "AVAILABLE" },
                { id: "304", status: "AVAILABLE" }
            ]
        },
        {
            floor: 2,
            name: "Deluxe",
            rooms: [
                { id: "201", status: "AVAILABLE" },
                { id: "202", status: "AVAILABLE" },
                { id: "203", status: "AVAILABLE" },
                { id: "204", status: "AVAILABLE" }
            ]
        },
        {
            floor: 1,
            name: "Lobby & Suite",
            rooms: [
                { id: "101", status: "AVAILABLE" },
                { id: "102", status: "AVAILABLE" }
            ]
        }
    ];

    res.json({ success: true, data: buildingData });
});

module.exports = router;
