const mongoose = require('mongoose');
const Expense = require('../models/Expense');

// @desc    Get dashboard top summary statistics
// @route   GET /api/dashboard/summary
// @access  Private
const getSummary = async (req, res) => {
  try {
    const userId = req.user._id;

    // Set boundary timestamps
    const now = new Date();

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

    // Total expenses & transaction count
    const totalAggregation = await Expense.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
          highestExpense: { $max: '$amount' },
          averageExpense: { $avg: '$amount' }
        }
      }
    ]);

    // Today's total expenses
    const todayAggregation = await Expense.aggregate([
      {
        $match: {
          user: userId,
          date: { $gte: startOfToday, $lte: endOfToday }
        }
      },
      {
        $group: {
          _id: null,
          todayAmount: { $sum: '$amount' }
        }
      }
    ]);

    // Current month total expenses
    const monthAggregation = await Expense.aggregate([
      {
        $match: {
          user: userId,
          date: { $gte: startOfMonth, $lte: endOfMonth }
        }
      },
      {
        $group: {
          _id: null,
          monthAmount: { $sum: '$amount' }
        }
      }
    ]);

    const totalStats = totalAggregation[0] || {
      totalAmount: 0,
      count: 0,
      highestExpense: 0,
      averageExpense: 0
    };

    const todayAmount = todayAggregation[0]?.todayAmount || 0;
    const monthAmount = monthAggregation[0]?.monthAmount || 0;

    return res.status(200).json({
      success: true,
      message: 'Dashboard summary calculated successfully',
      data: {
        totalExpenses: totalStats.totalAmount,
        thisMonthExpenses: monthAmount,
        todayExpenses: todayAmount,
        transactionCount: totalStats.count,
        highestExpense: totalStats.highestExpense || 0,
        averageExpense: Math.round(totalStats.averageExpense || 0)
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error calculating summary metrics'
    });
  }
};

// @desc    Get monthly spending breakdown for current year
// @route   GET /api/dashboard/monthly
// @access  Private
const getMonthlyOverview = async (req, res) => {
  try {
    const userId = req.user._id;
    const currentYear = new Date().getFullYear();

    const startOfYear = new Date(currentYear, 0, 1);
    const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59, 999);

    const monthlyData = await Expense.aggregate([
      {
        $match: {
          user: userId,
          date: { $gte: startOfYear, $lte: endOfYear }
        }
      },
      {
        $group: {
          _id: { $month: '$date' },
          total: { $sum: '$amount' }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Build 12-month array with real values or zero
    const fullYearData = monthNames.map((name, index) => {
      const monthNumber = index + 1;
      const found = monthlyData.find((item) => item._id === monthNumber);
      return {
        month: name,
        monthNumber,
        total: found ? found.total : 0
      };
    });

    return res.status(200).json({
      success: true,
      message: 'Monthly breakdown fetched successfully',
      data: fullYearData
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error calculating monthly overview'
    });
  }
};

// @desc    Get category-wise spending breakdown
// @route   GET /api/dashboard/categories
// @access  Private
const getCategoryBreakdown = async (req, res) => {
  try {
    const userId = req.user._id;

    const categories = await Expense.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      { $sort: { total: -1 } }
    ]);

    const formattedCategories = categories.map((item) => ({
      category: item._id,
      total: item.total,
      count: item.count
    }));

    return res.status(200).json({
      success: true,
      message: 'Category breakdown fetched successfully',
      data: formattedCategories
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error calculating category breakdown'
    });
  }
};

// @desc    Get latest 5 expenses
// @route   GET /api/dashboard/recent
// @access  Private
const getRecentExpenses = async (req, res) => {
  try {
    const userId = req.user._id;

    const recentExpenses = await Expense.find({ user: userId })
      .sort({ date: -1, createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      message: 'Recent expenses fetched successfully',
      data: recentExpenses
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error retrieving recent expenses'
    });
  }
};

module.exports = {
  getSummary,
  getMonthlyOverview,
  getCategoryBreakdown,
  getRecentExpenses
};