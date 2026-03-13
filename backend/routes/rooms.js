const express = require('express');
const router = express.Router();
const { getRooms, getRoom, searchRooms } = require('../controllers/rooms');

router.get('/', getRooms);
router.get('/search', searchRooms);
router.get('/:id', getRoom);

module.exports = router;
