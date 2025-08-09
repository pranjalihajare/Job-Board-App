const express = require('express');
const router = express.Router();
const appCtrl = require('../controllers/applicationController');

router.post('/:jobId', appCtrl.applyToJob);
module.exports = router;
