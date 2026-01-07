const express = require('express');
const router = express.Router();
const { requestRide, acceptRide, startRide, completeRide, getRideHistory } = require('../controllers/ride.controller');
const { protect } = require('../middlewares/auth.middleware');
const { restrictTo } = require('../middlewares/role.middleware');

router.post('/request', protect, restrictTo('passenger'), requestRide);
router.post('/:id/accept', protect, restrictTo('driver'), acceptRide);
router.post('/:id/start', protect, restrictTo('driver'), startRide);
router.post('/:id/complete', protect, restrictTo('driver'), completeRide);
router.get('/history', protect, getRideHistory);

module.exports = router;
