const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const jobCtrl = require('../controllers/jobController');

router.get('/', jobCtrl.getJobs);
router.post('/', auth, jobCtrl.createJob);
router.put('/:id', auth, jobCtrl.updateJob);
router.delete('/:id', auth, jobCtrl.deleteJob);

module.exports = router;
