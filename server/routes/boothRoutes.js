const express = require('express');
const router = express.Router();
const boothController = require('../controllers/boothController');
const uploadBoothModel = require('../middleware/uploadBoothModel');

const uploadFields = uploadBoothModel.any();

router.post('/events/:eventId/enterprise-booths', uploadFields, boothController.saveEnterpriseBooths);
router.get('/events/:eventId/booth-configurations', boothController.getEventBooths);

module.exports = router;