const mongoose = require('mongoose');
const Expense = require('../models/Expense');

// @desc    Create a new expense
// @route   POST /api/expenses
// @access  Private
const createExpense = async (req, res) => {
  try {
    const { amount, category, description, date } = req.body;

    if (!amount || !category || !description || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please provide amount, category, description, and date'
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0'
      });
    }

    const expense = await Expense.create({
      user: req.user._id,
      amount: Number(amount),
      category,
      description: description.trim(),
      date: new Date(date)
    });

    return res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: expense
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error creating expense'
    });
  }
};

// @desc    Get all expenses for logged-in user with search, filter, and sort
// @route   GET /api/expenses
// @access  Private
const getExpenses = async (req, res) => {
  try {
    const { search, category, fromDate, toDate, sort } = req.query;

    // Build query object tied strictly to req.user._id
    let query = { user: req.user._id };

    // Search by description (case-insensitive regex)
    if (search && search.trim() !== '') {
      query.description = { $regex: search.trim(), $options: 'i' };
    }

    // Filter by category
    if (category && category !== 'All') {
      query.category = category;
    }

    // Filter by date range
    if (fromDate || toDate) {
      query.date = {};
      if (fromDate) {
        query.date.$gte = new Date(fromDate);
      }
      if (toDate) {
        // Set to end of the day for inclusive filtering
        const endDay = new Date(toDate);
        endDay.setHours(23, 59, 59, 999);
        query.date.$lte = endDay;
      }
    }

    // Sorting logic
    let sortOption = { date: -1 }; // Default: Newest first
    if (sort === 'oldest') {
      sortOption = { date: 1 };
    } else if (sort === 'highest') {
      sortOption = { amount: -1 };
    } else if (sort === 'lowest') {
      sortOption = { amount: 1 };
    }

    const expenses = await Expense.find(query).sort(sortOption);

    return res.status(200).json({
      success: true,
      count: expenses.length,
      message: 'Expenses retrieved successfully',
      data: expenses
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error retrieving expenses'
    });
  }
};

// @desc    Get single expense by ID
// @route   GET /api/expenses/:id
// @access  Private
const getExpenseById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid expense ID'
      });
    }

    const expense = await Expense.findOne({ _id: id, user: req.user._id });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Expense details fetched successfully',
      data: expense
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error retrieving expense details'
    });
  }
};

// @desc    Update an existing expense
// @route   PUT /api/expenses/:id
// @access  Private
const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, category, description, date } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid expense ID'
      });
    }

    if (!amount || !category || !description || !date) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    if (Number(amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0'
      });
    }

    const expense = await Expense.findOneAndUpdate(
      { _id: id, user: req.user._id },
      {
        amount: Number(amount),
        category,
        description: description.trim(),
        date: new Date(date)
      },
      { new: true, runValidators: true }
    );

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found or unauthorized'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: expense
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error updating expense'
    });
  }
};

// @desc    Delete an expense
// @route   DELETE /api/expenses/:id
// @access  Private
const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid expense ID'
      });
    }

    const expense = await Expense.findOneAndDelete({
      _id: id,
      user: req.user._id
    });

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found or unauthorized'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
      data: { id: expense._id }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error deleting expense'
    });
  }
};

module.exports = {
  createExpense,
  getExpenses,
  getExpenseById,
  updateExpense,
  deleteExpense
};