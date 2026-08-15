const express = require('express');
const router = express.Router();
const {
  getSummary,
  getMonthlyOverview,
  getCategoryBreakdown,
  getRecentExpenses
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/summary', getSummary);
router.get('/monthly', getMonthlyOverview);
router.get('/categories', getCategoryBreakdown);
router.get('/recent', getRecentExpenses);

module.exports = router;